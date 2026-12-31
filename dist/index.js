var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var _a, _b, _c, _area, _controller, _color, _space, _showGamutBoundaries, _held, _draggingColor, _effectiveConfig, _chromaLUT, _polarLUT, _worker, _renderSeqId, _lastRenderedId, _workerBusy, _pendingWorkerMsg, _AreaPicker_instances, toValue_fn, restoreHeld_fn, _d, _e, _value, _switchOrigin, _space2, _theme, _open, _anchor, _error, _noAlpha, _noHexShorten, _showGamutBoundaries2, _backdrop, _contrast, _schemeQuery, _onSchemeChange, _gamut, _previewEffectCleanup, _colorSchemeEffectCleanup, _errorEffectCleanup, _controlsEffectCleanup, _controlsUpdate, _cancelPendingApply, _areaPickerEffectCleanup, _formValueEffectCleanup, _areaPickerGamutBoundariesEffectCleanup, _areaPicker, _programmaticUpdate, _ColorInput_instances, detectSpace_fn, detectFormat_fn, spaceList_fn, isOffered_fn, convertTo_fn, fitToOffered_fn, _authoredSpace, _spacePicked, pickSpace_fn, initialSpace_fn, placeColor_fn, setSpace_fn, hexOut_fn, _internals, _defaultState, _disabled, _pendingRestore, syncFormValue_fn, _labelObserver, _observedLabels, syncAccessibleName_fn, isInlinePickerVisible_fn, _root, _panel, _controls, _spaceSelect, _infoInput, _heldSlots, _chip, _internalTrigger, _textInput, _errorMessage, _lastInvoker, _focusBeforeOpen, _escapeAt, _editingField, _editStart, _valueLiveRegion, _announceTimeout, _announceReady, _connection, upgradeProperty_fn, resolveBackdrop_fn, _onPanelTransition, heldDisplay_fn, _attrsStale, writeBackAttrs_fn, renderSpaceOptions_fn, applySpaceList_fn, syncPanel_fn, emitChange_fn, changeDetail_fn, announceValue_fn, validateAndSetColor_fn, restoreColor_fn, _lastPlacement, _lastPanelSize, _cleanup, _followed, _rafId, usingCSSAnchor_fn, startReposition_fn, stopReposition_fn, scheduleReposition_fn, positionNow_fn, getAnchorRect_fn, measurePanel_fn, renderControls_fn, updateControls_fn;
var i = Symbol.for("preact-signals");
function t() {
  if (!(s > 1)) {
    var i2, t2 = false;
    while (void 0 !== h) {
      var r2 = h;
      h = void 0;
      f++;
      while (void 0 !== r2) {
        var o2 = r2.o;
        r2.o = void 0;
        r2.f &= -3;
        if (!(8 & r2.f) && c(r2)) try {
          r2.c();
        } catch (r3) {
          if (!t2) {
            i2 = r3;
            t2 = true;
          }
        }
        r2 = o2;
      }
    }
    f = 0;
    s--;
    if (t2) throw i2;
  } else s--;
}
function r(i2) {
  if (s > 0) return i2();
  s++;
  try {
    return i2();
  } finally {
    t();
  }
}
var o = void 0;
function n$1(i2) {
  var t2 = o;
  o = void 0;
  try {
    return i2();
  } finally {
    o = t2;
  }
}
var h = void 0, s = 0, f = 0, v = 0;
function e(i2) {
  if (void 0 !== o) {
    var t2 = i2.n;
    if (void 0 === t2 || t2.t !== o) {
      t2 = { i: 0, S: i2, p: o.s, n: void 0, t: o, e: void 0, x: void 0, r: t2 };
      if (void 0 !== o.s) o.s.n = t2;
      o.s = t2;
      i2.n = t2;
      if (32 & o.f) i2.S(t2);
      return t2;
    } else if (-1 === t2.i) {
      t2.i = 0;
      if (void 0 !== t2.n) {
        t2.n.p = t2.p;
        if (void 0 !== t2.p) t2.p.n = t2.n;
        t2.p = o.s;
        t2.n = void 0;
        o.s.n = t2;
        o.s = t2;
      }
      return t2;
    }
  }
}
function u(i2, t2) {
  this.v = i2;
  this.i = 0;
  this.n = void 0;
  this.t = void 0;
  this.W = null == t2 ? void 0 : t2.watched;
  this.Z = null == t2 ? void 0 : t2.unwatched;
  this.name = null == t2 ? void 0 : t2.name;
}
u.prototype.brand = i;
u.prototype.h = function() {
  return true;
};
u.prototype.S = function(i2) {
  var t2 = this, r2 = this.t;
  if (r2 !== i2 && void 0 === i2.e) {
    i2.x = r2;
    this.t = i2;
    if (void 0 !== r2) r2.e = i2;
    else n$1(function() {
      var i3;
      null == (i3 = t2.W) || i3.call(t2);
    });
  }
};
u.prototype.U = function(i2) {
  var t2 = this;
  if (void 0 !== this.t) {
    var r2 = i2.e, o2 = i2.x;
    if (void 0 !== r2) {
      r2.x = o2;
      i2.e = void 0;
    }
    if (void 0 !== o2) {
      o2.e = r2;
      i2.x = void 0;
    }
    if (i2 === this.t) {
      this.t = o2;
      if (void 0 === o2) n$1(function() {
        var i3;
        null == (i3 = t2.Z) || i3.call(t2);
      });
    }
  }
};
u.prototype.subscribe = function(i2) {
  var t2 = this;
  return E(function() {
    var r2 = t2.value, n2 = o;
    o = void 0;
    try {
      i2(r2);
    } finally {
      o = n2;
    }
  }, { name: "sub" });
};
u.prototype.valueOf = function() {
  return this.value;
};
u.prototype.toString = function() {
  return this.value + "";
};
u.prototype.toJSON = function() {
  return this.value;
};
u.prototype.peek = function() {
  var i2 = o;
  o = void 0;
  try {
    return this.value;
  } finally {
    o = i2;
  }
};
Object.defineProperty(u.prototype, "value", { get: function() {
  var i2 = e(this);
  if (void 0 !== i2) i2.i = this.i;
  return this.v;
}, set: function(i2) {
  if (i2 !== this.v) {
    if (f > 100) throw new Error("Cycle detected");
    this.v = i2;
    this.i++;
    v++;
    s++;
    try {
      for (var r2 = this.t; void 0 !== r2; r2 = r2.x) r2.t.N();
    } finally {
      t();
    }
  }
} });
function d$1(i2, t2) {
  return new u(i2, t2);
}
function c(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) if (t2.S.i !== t2.i || !t2.S.h() || t2.S.i !== t2.i) return true;
  return false;
}
function a(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) {
    var r2 = t2.S.n;
    if (void 0 !== r2) t2.r = r2;
    t2.S.n = t2;
    t2.i = -1;
    if (void 0 === t2.n) {
      i2.s = t2;
      break;
    }
  }
}
function l(i2) {
  var t2 = i2.s, r2 = void 0;
  while (void 0 !== t2) {
    var o2 = t2.p;
    if (-1 === t2.i) {
      t2.S.U(t2);
      if (void 0 !== o2) o2.n = t2.n;
      if (void 0 !== t2.n) t2.n.p = o2;
    } else r2 = t2;
    t2.S.n = t2.r;
    if (void 0 !== t2.r) t2.r = void 0;
    t2 = o2;
  }
  i2.s = r2;
}
function y(i2, t2) {
  u.call(this, void 0);
  this.x = i2;
  this.s = void 0;
  this.g = v - 1;
  this.f = 4;
  this.W = null == t2 ? void 0 : t2.watched;
  this.Z = null == t2 ? void 0 : t2.unwatched;
  this.name = null == t2 ? void 0 : t2.name;
}
y.prototype = new u();
y.prototype.h = function() {
  this.f &= -3;
  if (1 & this.f) return false;
  if (32 == (36 & this.f)) return true;
  this.f &= -5;
  if (this.g === v) return true;
  this.g = v;
  this.f |= 1;
  if (this.i > 0 && !c(this)) {
    this.f &= -2;
    return true;
  }
  var i2 = o;
  try {
    a(this);
    o = this;
    var t2 = this.x();
    if (16 & this.f || this.v !== t2 || 0 === this.i) {
      this.v = t2;
      this.f &= -17;
      this.i++;
    }
  } catch (i3) {
    this.v = i3;
    this.f |= 16;
    this.i++;
  }
  o = i2;
  l(this);
  this.f &= -2;
  return true;
};
y.prototype.S = function(i2) {
  if (void 0 === this.t) {
    this.f |= 36;
    for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.S(t2);
  }
  u.prototype.S.call(this, i2);
};
y.prototype.U = function(i2) {
  if (void 0 !== this.t) {
    u.prototype.U.call(this, i2);
    if (void 0 === this.t) {
      this.f &= -33;
      for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
    }
  }
};
y.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var i2 = this.t; void 0 !== i2; i2 = i2.x) i2.t.N();
  }
};
Object.defineProperty(y.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var i2 = e(this);
  this.h();
  if (void 0 !== i2) i2.i = this.i;
  if (16 & this.f) throw this.v;
  return this.v;
} });
function w(i2, t2) {
  return new y(i2, t2);
}
function _(i2) {
  var r2 = i2.u;
  i2.u = void 0;
  if ("function" == typeof r2) {
    s++;
    var n2 = o;
    o = void 0;
    try {
      r2();
    } catch (t2) {
      i2.f &= -2;
      i2.f |= 8;
      b$1(i2);
      throw t2;
    } finally {
      o = n2;
      t();
    }
  }
}
function b$1(i2) {
  for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
  i2.x = void 0;
  i2.s = void 0;
  _(i2);
}
function g$1(i2) {
  if (o !== this) throw new Error("Out-of-order effect");
  l(this);
  o = i2;
  this.f &= -2;
  if (8 & this.f) b$1(this);
  t();
}
function p$1(i2, t2) {
  this.x = i2;
  this.u = void 0;
  this.s = void 0;
  this.o = void 0;
  this.f = 32;
  this.name = null == t2 ? void 0 : t2.name;
}
p$1.prototype.c = function() {
  var i2 = this.S();
  try {
    if (8 & this.f) return;
    if (void 0 === this.x) return;
    var t2 = this.x();
    if ("function" == typeof t2) this.u = t2;
  } finally {
    i2();
  }
};
p$1.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1;
  this.f &= -9;
  _(this);
  a(this);
  s++;
  var i2 = o;
  o = this;
  return g$1.bind(this, i2);
};
p$1.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 2;
    this.o = h;
    h = this;
  }
};
p$1.prototype.d = function() {
  this.f |= 8;
  if (!(1 & this.f)) b$1(this);
};
p$1.prototype.dispose = function() {
  this.d();
};
function E(i2, t2) {
  var r2 = new p$1(i2, t2);
  try {
    r2.c();
  } catch (i3) {
    r2.d();
    throw i3;
  }
  var o2 = r2.d.bind(r2);
  o2[Symbol.dispose] = o2;
  return o2;
}
function dot3(a2, b2) {
  return a2[0] * b2[0] + a2[1] * b2[1] + a2[2] * b2[2];
}
function multiply_v3_m3x3(input, matrix, out = [0, 0, 0]) {
  const x = dot3(input, matrix[0]);
  const y2 = dot3(input, matrix[1]);
  const z = dot3(input, matrix[2]);
  out[0] = x;
  out[1] = y2;
  out[2] = z;
  return out;
}
function isString(str) {
  return type(str) === "string";
}
function type(o2) {
  let str = Object.prototype.toString.call(o2);
  return (str.match(/^\[object\s+(.*?)\]$/)[1] || "").toLowerCase();
}
function serializeNumber(n2, { precision = 16, unit }) {
  if (isNone(n2)) {
    return "none";
  }
  n2 = +toPrecision(n2, precision);
  return n2 + (unit != null ? unit : "");
}
function isNone(n2) {
  return n2 === null;
}
function toPrecision(n2, precision) {
  if (n2 === 0) {
    return 0;
  }
  let integer = ~~n2;
  let digits = 0;
  if (integer && precision) {
    digits = ~~Math.log10(Math.abs(integer)) + 1;
  }
  const multiplier = 10 ** (precision - digits);
  return Math.floor(n2 * multiplier + 0.5) / multiplier;
}
function interpolate(start, end, p2) {
  if (isNaN(start)) {
    return end;
  }
  if (isNaN(end)) {
    return start;
  }
  return start + (end - start) * p2;
}
function interpolateInv(start, end, value) {
  return (value - start) / (end - start);
}
function mapRange(from, to2, value) {
  if (!from || !to2 || from === to2 || from[0] === to2[0] && from[1] === to2[1] || isNaN(value) || value === null) {
    return value;
  }
  return interpolate(to2[0], to2[1], interpolateInv(from[0], from[1], value));
}
function clamp$1(min, val, max2) {
  return Math.max(Math.min(max2, val), min);
}
function copySign(to2, from) {
  return Math.sign(to2) === Math.sign(from) ? to2 : -to2;
}
function spow(base, exp) {
  return copySign(Math.abs(base) ** exp, base);
}
function zdiv(n2, d2) {
  return d2 === 0 ? 0 : n2 / d2;
}
function bisectLeft(arr, value, lo = 0, hi = arr.length) {
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (arr[mid] < value) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}
function isInstance(arg, constructor) {
  var _a2;
  if (arg instanceof constructor) {
    return true;
  }
  const targetName = constructor.name;
  while (arg) {
    const proto = Object.getPrototypeOf(arg);
    const constructorName = (_a2 = proto == null ? void 0 : proto.constructor) == null ? void 0 : _a2.name;
    if (constructorName === targetName) {
      return true;
    }
    if (!constructorName || constructorName === "Object") {
      return false;
    }
    arg = proto;
  }
  return false;
}
class Type {
  /**
   * @param {any} type
   * @param {import("./types.js").CoordMeta} coordMeta
   */
  constructor(type2, coordMeta) {
    // Class properties - declared here so that type inference works
    __publicField(this, "type");
    __publicField(this, "coordMeta");
    __publicField(this, "coordRange");
    /** @type {[number, number]} */
    __publicField(this, "range");
    var _a2;
    if (typeof type2 === "object") {
      this.coordMeta = type2;
    }
    if (coordMeta) {
      this.coordMeta = coordMeta;
      this.coordRange = (_a2 = coordMeta.range) != null ? _a2 : coordMeta.refRange;
    }
    if (typeof type2 === "string") {
      let params = type2.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);
      if (!params) {
        throw new TypeError(`Cannot parse ${type2} as a type definition.`);
      }
      this.type = params.groups.type;
      let { min, max: max2 } = params.groups;
      if (min || max2) {
        this.range = [+min, +max2];
      }
    }
  }
  /** @returns {[number, number]} */
  get computedRange() {
    if (this.range) {
      return this.range;
    }
    if (this.type === "<percentage>") {
      return this.percentageRange();
    } else if (this.type === "<angle>") {
      return [0, 360];
    }
    return null;
  }
  get unit() {
    if (this.type === "<percentage>") {
      return "%";
    } else if (this.type === "<angle>") {
      return "deg";
    }
    return "";
  }
  /**
   * Map a number to the internal representation
   * @param {number} number
   */
  resolve(number) {
    if (this.type === "<angle>") {
      return number;
    }
    let fromRange = this.computedRange;
    let toRange = this.coordRange;
    if (this.type === "<percentage>") {
      toRange != null ? toRange : toRange = this.percentageRange();
    }
    return mapRange(fromRange, toRange, number);
  }
  /**
   * Serialize a number from the internal representation to a string
   * @param {number} number
   * @param {number} [precision]
   */
  serialize(number, precision) {
    let toRange = this.type === "<percentage>" ? this.percentageRange(100) : this.computedRange;
    let unit = this.unit;
    number = mapRange(this.coordRange, toRange, number);
    return serializeNumber(number, { unit, precision });
  }
  toString() {
    let ret = this.type;
    if (this.range) {
      let [min = "", max2 = ""] = this.range;
      ret += `[${min},${max2}]`;
    }
    return ret;
  }
  /**
   * Returns a percentage range for values of this type
   * @param {number} scale
   * @returns {[number, number]}
   */
  percentageRange(scale = 1) {
    let range;
    if (this.coordMeta && this.coordMeta.range || this.coordRange && this.coordRange[0] >= 0) {
      range = [0, 1];
    } else {
      range = [-1, 1];
    }
    return [range[0] * scale, range[1] * scale];
  }
  static get(type2, coordMeta) {
    if (isInstance(type2, this)) {
      return type2;
    }
    return new this(type2, coordMeta);
  }
}
const instance = Symbol("instance");
class Format {
  /**
   * @param {FormatInterface} format
   * @param {ColorSpace} space
   */
  constructor(format, space = format.space) {
    // Class properties - declared here so that type inference works
    __publicField(this, "type");
    __publicField(this, "name");
    __publicField(this, "spaceCoords");
    /** @type {Type[][]} */
    __publicField(this, "coords");
    /** @type {string | undefined} */
    __publicField(this, "id");
    /** @type {boolean | undefined} */
    __publicField(this, "alpha");
    format[instance] = this;
    this.type = "function";
    this.name = "color";
    Object.assign(this, format);
    this.space = space;
    if (this.type === "custom") {
      return;
    }
    this.spaceCoords = Object.values(space.coords);
    if (!this.coords) {
      this.coords = this.spaceCoords.map((coordMeta) => {
        let ret = ["<number>", "<percentage>"];
        if (coordMeta.type === "angle") {
          ret.push("<angle>");
        }
        return ret;
      });
    }
    this.coords = this.coords.map(
      /** @param {string | string[] | Type[]} types */
      (types, i2) => {
        let coordMeta = this.spaceCoords[i2];
        if (typeof types === "string") {
          types = types.trim().split(/\s*\|\s*/);
        }
        return types.map((type2) => Type.get(type2, coordMeta));
      }
    );
  }
  /**
   * @param {Coords} coords
   * @param {number} precision
   * @param {Type[]} types
   */
  serializeCoords(coords, precision, types) {
    types = coords.map((_2, i2) => {
      var _a2;
      return Type.get((_a2 = types == null ? void 0 : types[i2]) != null ? _a2 : this.coords[i2][0], this.spaceCoords[i2]);
    });
    return coords.map((c4, i2) => types[i2].serialize(c4, precision));
  }
  /**
   * Validates the coordinates of a color against a format's coord grammar and
   * maps the coordinates to the range or refRange of the coordinates.
   * @param {Coords} coords
   * @param {[string, string, string]} types
   */
  coerceCoords(coords, types) {
    return Object.entries(this.space.coords).map(([id, coordMeta], i2) => {
      var _a2;
      let arg = coords[i2];
      if (isNone(arg) || isNaN(arg)) {
        return arg;
      }
      let providedType = types[i2];
      let type2 = this.coords[i2].find((c4) => c4.type == providedType);
      if (!type2) {
        let coordName = coordMeta.name || id;
        throw new TypeError(
          `${(_a2 = providedType != null ? providedType : (
            /** @type {any} */
            arg == null ? void 0 : arg.raw
          )) != null ? _a2 : arg} not allowed for ${coordName} in ${this.name}()`
        );
      }
      arg = type2.resolve(arg);
      if (type2.range) {
        types[i2] = type2.toString();
      }
      return arg;
    });
  }
  /**
   * @returns {boolean | Required<FormatInterface>["serialize"]}
   */
  canSerialize() {
    return this.type === "function" || /** @type {any} */
    this.serialize;
  }
  /**
   * @param {string} str
   * @returns {(import("./types.js").ColorConstructor) | undefined | null}
   */
  parse(str) {
    return null;
  }
  /**
   * @param {Format | FormatInterface} format
   * @param {RemoveFirstElement<ConstructorParameters<typeof Format>>} args
   * @returns {Format}
   */
  static get(format, ...args) {
    if (!format || isInstance(format, this)) {
      return (
        /** @type {Format} */
        format
      );
    }
    if (format[instance]) {
      return format[instance];
    }
    return new Format(format, ...args);
  }
}
class Hooks {
  add(name, callback, first) {
    if (typeof arguments[0] != "string") {
      for (var name in arguments[0]) {
        this.add(name, arguments[0][name], arguments[1]);
      }
      return;
    }
    (Array.isArray(name) ? name : [name]).forEach(function(name2) {
      this[name2] = this[name2] || [];
      if (callback) {
        this[name2][first ? "unshift" : "push"](callback);
      }
    }, this);
  }
  run(name, env) {
    this[name] = this[name] || [];
    this[name].forEach(function(callback) {
      callback.call(env && env.context ? env.context : env, env);
    });
  }
}
const hooks = new Hooks();
const WHITES = {
  // for compatibility, the four-digit chromaticity-derived ones everyone else uses
  D50: [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585],
  D65: [0.3127 / 0.329, 1, (1 - 0.3127 - 0.329) / 0.329]
};
function getWhite(name) {
  if (Array.isArray(name)) {
    return name;
  }
  return WHITES[name];
}
function adapt$1(W1, W2, XYZ, options = {}) {
  W1 = getWhite(W1);
  W2 = getWhite(W2);
  if (!W1 || !W2) {
    throw new TypeError(
      `Missing white point to convert ${!W1 ? "from" : ""}${!W1 && !W2 ? "/" : ""}${!W2 ? "to" : ""}`
    );
  }
  if (W1 === W2) {
    return XYZ;
  }
  let env = { W1, W2, XYZ, options };
  hooks.run("chromatic-adaptation-start", env);
  if (!env.M) {
    if (env.W1 === WHITES.D65 && env.W2 === WHITES.D50) {
      env.M = [
        [1.0479297925449969, 0.022946870601609652, -0.05019226628920524],
        [0.02962780877005599, 0.9904344267538799, -0.017073799063418826],
        [-0.009243040646204504, 0.015055191490298152, 0.7518742814281371]
      ];
    } else if (env.W1 === WHITES.D50 && env.W2 === WHITES.D65) {
      env.M = [
        [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
        [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
        [0.012314014864481998, -0.020507649298898964, 1.330365926242124]
      ];
    }
  }
  hooks.run("chromatic-adaptation-end", env);
  if (env.M) {
    return multiply_v3_m3x3(env.XYZ, env.M);
  } else {
    throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.");
  }
}
const defaults = {
  gamut_mapping: "css",
  precision: 5,
  deltaE: "76",
  // Default deltaE method
  verbose: ((_c = (_b = (_a = globalThis == null ? void 0 : globalThis.process) == null ? void 0 : _a.env) == null ? void 0 : _b.NODE_ENV) == null ? void 0 : _c.toLowerCase()) !== "test",
  warn: function warn(msg) {
    var _a2, _b2;
    if (this.verbose) {
      (_b2 = (_a2 = globalThis == null ? void 0 : globalThis.console) == null ? void 0 : _a2.warn) == null ? void 0 : _b2.call(_a2, msg);
    }
  }
};
function parse(str, options) {
  var _a2, _b2, _c2, _d2;
  let env = {
    str: (_a2 = String(str)) == null ? void 0 : _a2.trim(),
    options
  };
  hooks.run("parse-start", env);
  if (env.color) {
    return env.color;
  }
  env.parsed = parseFunction(env.str);
  let ret;
  let meta = env.options ? (_b2 = env.options.parseMeta) != null ? _b2 : env.options.meta : null;
  if (env.parsed) {
    let name = env.parsed.name;
    let format;
    let space;
    let coords = env.parsed.args;
    let types = coords.map((c4, i2) => {
      var _a3;
      return (_a3 = env.parsed.argMeta[i2]) == null ? void 0 : _a3.type;
    });
    if (name === "color") {
      let id = coords.shift();
      types.shift();
      let alternateId = id.startsWith("--") ? id.substring(2) : `--${id}`;
      let ids = [id, alternateId];
      format = ColorSpace.findFormat({ name, id: ids, type: "function" });
      if (!format) {
        let didYouMean;
        let registryId = id in ColorSpace.registry ? id : alternateId;
        if (registryId in ColorSpace.registry) {
          let cssId = (_d2 = (_c2 = ColorSpace.registry[registryId].formats) == null ? void 0 : _c2.color) == null ? void 0 : _d2.id;
          if (cssId) {
            let altColor = str.replace("color(" + id, "color(" + cssId);
            didYouMean = `Did you mean ${altColor}?`;
          }
        }
        throw new TypeError(
          `Cannot parse ${env.str}. ` + (didYouMean != null ? didYouMean : "Missing a plugin?")
        );
      }
      space = format.space;
      if (format.id.startsWith("--") && !id.startsWith("--")) {
        defaults.warn(
          `${space.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${format.id}) instead of color(${id}).`
        );
      }
      if (id.startsWith("--") && !format.id.startsWith("--")) {
        defaults.warn(
          `${space.name} is a standard space and supported in the CSS spec. Use color(${format.id}) instead of prefixed color(${id}).`
        );
      }
    } else {
      format = ColorSpace.findFormat({ name, type: "function" });
      space = format.space;
    }
    if (meta) {
      Object.assign(meta, {
        format,
        formatId: format.name,
        types,
        commas: env.parsed.commas
      });
    }
    let alpha = 1;
    if (env.parsed.lastAlpha) {
      alpha = env.parsed.args.pop();
      if (meta) {
        meta.alphaType = types.pop();
      }
    }
    let coordCount = format.coords.length;
    if (coords.length !== coordCount) {
      throw new TypeError(
        `Expected ${coordCount} coordinates for ${space.id} in ${env.str}), got ${coords.length}`
      );
    }
    coords = format.coerceCoords(coords, types);
    ret = { spaceId: space.id, coords, alpha };
  } else {
    spaceloop: for (let space of ColorSpace.all) {
      for (let formatId in space.formats) {
        let format = space.formats[formatId];
        if (format.type !== "custom") {
          continue;
        }
        if (format.test && !format.test(env.str)) {
          continue;
        }
        let formatObject = space.getFormat(format);
        let color = formatObject.parse(env.str);
        if (color) {
          if (meta) {
            Object.assign(meta, { format: formatObject, formatId });
          }
          ret = color;
          break spaceloop;
        }
      }
    }
  }
  if (!ret) {
    throw new TypeError(`Could not parse ${str} as a color. Missing a plugin?`);
  }
  ret.alpha = isNone(ret.alpha) ? ret.alpha : ret.alpha === void 0 ? 1 : clamp$1(0, ret.alpha, 1);
  return ret;
}
const units = {
  "%": 0.01,
  deg: 1,
  grad: 0.9,
  rad: 180 / Math.PI,
  turn: 360
};
const regex = {
  // Need to list calc(NaN) explicitly as otherwise its ending paren would terminate the function call
  function: /^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,
  number: /^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,
  unitValue: RegExp(`(${Object.keys(units).join("|")})$`),
  // NOTE The -+ are not just for prefix, but also for idents, and e+N notation!
  singleArgument: /\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g
};
function parseArgument(rawArg) {
  var _a2;
  let meta = {};
  let unit = (_a2 = rawArg.match(regex.unitValue)) == null ? void 0 : _a2[0];
  let value = meta.raw = rawArg;
  if (unit) {
    meta.type = unit === "%" ? "<percentage>" : "<angle>";
    meta.unit = unit;
    meta.unitless = Number(value.slice(0, -unit.length));
    value = meta.unitless * units[unit];
  } else if (regex.number.test(value)) {
    value = Number(value);
    meta.type = "<number>";
  } else if (value === "none") {
    value = null;
  } else if (value === "NaN" || value === "calc(NaN)") {
    value = NaN;
    meta.type = "<number>";
  } else {
    meta.type = "<ident>";
  }
  return { value: (
    /** @type {number} */
    value
  ), meta: (
    /** @type {ArgumentMeta} */
    meta
  ) };
}
function parseFunction(str) {
  if (!str) {
    return;
  }
  str = str.trim();
  let parts = str.match(regex.function);
  if (parts) {
    let args = [];
    let argMeta = [];
    let lastAlpha = false;
    let name = parts[1].toLowerCase();
    let separators = parts[2].replace(regex.singleArgument, ($0, rawArg) => {
      let { value, meta } = parseArgument(rawArg);
      if (
        // If there's a slash here, it's modern syntax
        $0.startsWith("/") || // If there's still elements to process after there's already 3 in `args` (and the we're not dealing with "color()"), it's likely to be a legacy color like "hsl(0, 0%, 0%, 0.5)"
        name !== "color" && args.length === 3
      ) {
        lastAlpha = true;
      }
      args.push(value);
      argMeta.push(meta);
      return "";
    });
    return {
      name,
      args,
      argMeta,
      lastAlpha,
      commas: separators.includes(","),
      rawName: parts[1],
      rawArgs: parts[2]
    };
  }
}
function getColor(color, options) {
  if (Array.isArray(color)) {
    return color.map((c4) => getColor(c4, options));
  }
  if (!color) {
    throw new TypeError("Empty color reference");
  }
  if (isString(color)) {
    color = parse(color, options);
  }
  let space = color.space || color.spaceId;
  if (typeof space === "string") {
    color.space = ColorSpace.get(space);
  }
  if (color.alpha === void 0) {
    color.alpha = 1;
  }
  return color;
}
const ε$4 = 75e-6;
const _ColorSpace = class _ColorSpace {
  constructor(options) {
    var _a2, _b2, _c2, _d2, _e2, _f;
    this.id = options.id;
    this.name = options.name;
    this.base = options.base ? _ColorSpace.get(options.base) : null;
    this.aliases = options.aliases;
    if (this.base) {
      this.fromBase = options.fromBase;
      this.toBase = options.toBase;
    }
    let coords = (_a2 = options.coords) != null ? _a2 : this.base.coords;
    for (let name in coords) {
      if (!("name" in coords[name])) {
        coords[name].name = name;
      }
    }
    this.coords = coords;
    let white2 = (_c2 = (_b2 = options.white) != null ? _b2 : this.base.white) != null ? _c2 : "D65";
    this.white = getWhite(white2);
    this.formats = (_d2 = options.formats) != null ? _d2 : {};
    for (let name in this.formats) {
      let format = this.formats[name];
      format.type || (format.type = "function");
      format.name || (format.name = name);
    }
    if (!((_e2 = this.formats.color) == null ? void 0 : _e2.id)) {
      this.formats.color = {
        ...(_f = this.formats.color) != null ? _f : {},
        id: options.cssId || this.id
      };
    }
    if (options.gamutSpace) {
      this.gamutSpace = options.gamutSpace === "self" ? this : _ColorSpace.get(options.gamutSpace);
    } else {
      if (this.isPolar) {
        this.gamutSpace = this.base;
      } else {
        this.gamutSpace = this;
      }
    }
    if (this.gamutSpace.isUnbounded) {
      this.inGamut = (coords2, options2) => {
        return true;
      };
    }
    this.referred = options.referred;
    Object.defineProperty(this, "path", {
      value: getPath(this).reverse(),
      writable: false,
      enumerable: true,
      configurable: true
    });
    hooks.run("colorspace-init-end", this);
  }
  inGamut(coords, { epsilon = ε$4 } = {}) {
    if (!this.equals(this.gamutSpace)) {
      coords = this.to(this.gamutSpace, coords);
      return this.gamutSpace.inGamut(coords, { epsilon });
    }
    let coordMeta = Object.values(this.coords);
    return coords.every((c4, i2) => {
      let meta = coordMeta[i2];
      if (meta.type !== "angle" && meta.range) {
        if (isNone(c4)) {
          return true;
        }
        let [min, max2] = meta.range;
        return (min === void 0 || c4 >= min - epsilon) && (max2 === void 0 || c4 <= max2 + epsilon);
      }
      return true;
    });
  }
  get isUnbounded() {
    return Object.values(this.coords).every((coord) => !("range" in coord));
  }
  get cssId() {
    var _a2, _b2;
    return ((_b2 = (_a2 = this.formats) == null ? void 0 : _a2.color) == null ? void 0 : _b2.id) || this.id;
  }
  get isPolar() {
    for (let id in this.coords) {
      if (this.coords[id].type === "angle") {
        return true;
      }
    }
    return false;
  }
  /**
   * Lookup a format in this color space
   * @param {string | object | Format} format - Format id if string. If object, it's converted to a `Format` object and returned.
   * @returns {Format}
   */
  getFormat(format) {
    if (!format) {
      return null;
    }
    if (format === "default") {
      format = Object.values(this.formats)[0];
    } else if (typeof format === "string") {
      format = this.formats[format];
    }
    let ret = Format.get(format, this);
    if (ret !== format && format.name in this.formats) {
      this.formats[format.name] = ret;
    }
    return ret;
  }
  /**
   * Check if this color space is the same as another color space reference.
   * Allows proxying color space objects and comparing color spaces with ids.
   * @param {string | ColorSpace} space ColorSpace object or id to compare to
   * @returns {boolean}
   */
  equals(space) {
    if (!space) {
      return false;
    }
    return this === space || this.id === space || this.id === space.id;
  }
  to(space, coords) {
    if (arguments.length === 1) {
      const color = getColor(space);
      [space, coords] = [color.space, color.coords];
    }
    space = _ColorSpace.get(space);
    if (this.equals(space)) {
      return coords;
    }
    coords = coords.map((c4) => isNone(c4) ? 0 : c4);
    let myPath = this.path;
    let otherPath = space.path;
    let connectionSpace, connectionSpaceIndex;
    for (let i2 = 0; i2 < myPath.length; i2++) {
      if (myPath[i2].equals(otherPath[i2])) {
        connectionSpace = myPath[i2];
        connectionSpaceIndex = i2;
      } else {
        break;
      }
    }
    if (!connectionSpace) {
      throw new Error(
        `Cannot convert between color spaces ${this} and ${space}: no connection space was found`
      );
    }
    for (let i2 = myPath.length - 1; i2 > connectionSpaceIndex; i2--) {
      coords = myPath[i2].toBase(coords);
    }
    for (let i2 = connectionSpaceIndex + 1; i2 < otherPath.length; i2++) {
      coords = otherPath[i2].fromBase(coords);
    }
    return coords;
  }
  from(space, coords) {
    if (arguments.length === 1) {
      const color = getColor(space);
      [space, coords] = [color.space, color.coords];
    }
    space = _ColorSpace.get(space);
    return space.to(this, coords);
  }
  toString() {
    return `${this.name} (${this.id})`;
  }
  getMinCoords() {
    var _a2;
    let ret = [];
    for (let id in this.coords) {
      let meta = this.coords[id];
      let range = meta.range || meta.refRange;
      ret.push((_a2 = range == null ? void 0 : range.min) != null ? _a2 : 0);
    }
    return ret;
  }
  // Returns array of unique color spaces
  static get all() {
    return [...new Set(Object.values(_ColorSpace.registry))];
  }
  static register(id, space) {
    if (arguments.length === 1) {
      space = arguments[0];
      id = space.id;
    }
    space = this.get(space);
    if (this.registry[id] && this.registry[id] !== space) {
      throw new Error(`Duplicate color space registration: '${id}'`);
    }
    this.registry[id] = space;
    if (arguments.length === 1 && space.aliases) {
      for (let alias of space.aliases) {
        this.register(alias, space);
      }
    }
    return space;
  }
  /**
   * Lookup ColorSpace object by name
   * @param {ColorSpace | string} name
   */
  static get(space, ...alternatives) {
    if (!space || isInstance(space, this)) {
      return space;
    }
    let argType = type(space);
    if (argType === "string") {
      let ret = _ColorSpace.registry[space.toLowerCase()];
      if (!ret) {
        throw new TypeError(`No color space found with id = "${space}"`);
      }
      return ret;
    }
    if (alternatives.length) {
      return _ColorSpace.get(...alternatives);
    }
    throw new TypeError(`${space} is not a valid color space`);
  }
  /**
   * Look up all color spaces for a format that matches certain criteria
   * @param {object | string} filters
   * @param {Array<ColorSpace>} [spaces=ColorSpace.all]
   * @returns {Format | null}
   */
  static findFormat(filters, spaces = _ColorSpace.all) {
    var _a2, _b2;
    if (!filters) {
      return null;
    }
    if (typeof filters === "string") {
      filters = { name: filters };
    }
    for (let space of spaces) {
      for (let [name, format] of Object.entries(space.formats)) {
        (_a2 = format.name) != null ? _a2 : format.name = name;
        (_b2 = format.type) != null ? _b2 : format.type = "function";
        let matches = (!filters.name || format.name === filters.name) && (!filters.type || format.type === filters.type);
        if (filters.id) {
          let ids = format.ids || [format.id];
          let filterIds = Array.isArray(filters.id) ? filters.id : [filters.id];
          matches && (matches = filterIds.some((id) => ids.includes(id)));
        }
        if (matches) {
          let ret = Format.get(format, space);
          if (ret !== format) {
            space.formats[format.name] = ret;
          }
          return ret;
        }
      }
    }
    return null;
  }
  /**
   * Get metadata about a coordinate of a color space
   *
   * @static
   * @param {Array | string} ref
   * @param {ColorSpace | string} [workingSpace]
   * @return {Object}
   */
  static resolveCoord(ref, workingSpace) {
    var _a2;
    let coordType = type(ref);
    let space, coord;
    if (coordType === "string") {
      if (ref.includes(".")) {
        [space, coord] = ref.split(".");
      } else {
        [space, coord] = [, ref];
      }
    } else if (Array.isArray(ref)) {
      [space, coord] = ref;
    } else {
      space = ref.space;
      coord = ref.coordId;
    }
    space = _ColorSpace.get(space);
    if (!space) {
      space = workingSpace;
    }
    if (!space) {
      throw new TypeError(
        `Cannot resolve coordinate reference ${ref}: No color space specified and relative references are not allowed here`
      );
    }
    coordType = type(coord);
    if (coordType === "number" || coordType === "string" && coord >= 0) {
      let meta = Object.entries(space.coords)[coord];
      if (meta) {
        return { space, id: meta[0], index: coord, ...meta[1] };
      }
    }
    space = _ColorSpace.get(space);
    let normalizedCoord = coord.toLowerCase();
    let i2 = 0;
    for (let id in space.coords) {
      let meta = space.coords[id];
      if (id.toLowerCase() === normalizedCoord || ((_a2 = meta.name) == null ? void 0 : _a2.toLowerCase()) === normalizedCoord) {
        return { space, id, index: i2, ...meta };
      }
      i2++;
    }
    throw new TypeError(
      `No "${coord}" coordinate found in ${space.name}. Its coordinates are: ${Object.keys(space.coords).join(", ")}`
    );
  }
};
__publicField(_ColorSpace, "registry", {});
__publicField(_ColorSpace, "DEFAULT_FORMAT", {
  type: "functions",
  name: "color"
});
let ColorSpace = _ColorSpace;
function getPath(space) {
  let ret = [space];
  for (let s2 = space; s2 = s2.base; ) {
    ret.push(s2);
  }
  return ret;
}
const xyz_d65 = new ColorSpace({
  id: "xyz-d65",
  name: "XYZ D65",
  coords: {
    x: {
      refRange: [0, 1],
      name: "X"
    },
    y: {
      refRange: [0, 1],
      name: "Y"
    },
    z: {
      refRange: [0, 1],
      name: "Z"
    }
  },
  white: "D65",
  formats: {
    color: {
      ids: ["xyz-d65", "xyz"]
    }
  },
  aliases: ["xyz"]
});
class RGBColorSpace extends ColorSpace {
  /**
   * Creates a new RGB ColorSpace.
   * If coords are not specified, they will use the default RGB coords.
   * Instead of `fromBase()` and `toBase()` functions,
   * you can specify to/from XYZ matrices and have `toBase()` and `fromBase()` automatically generated.
   * @param {RGBOptions} options
   */
  constructor(options) {
    var _a2, _b2, _c2;
    if (!options.coords) {
      options.coords = {
        r: {
          range: [0, 1],
          name: "Red"
        },
        g: {
          range: [0, 1],
          name: "Green"
        },
        b: {
          range: [0, 1],
          name: "Blue"
        }
      };
    }
    if (!options.base) {
      options.base = xyz_d65;
    }
    if (options.toXYZ_M && options.fromXYZ_M) {
      (_a2 = options.toBase) != null ? _a2 : options.toBase = (rgb) => {
        let xyz = multiply_v3_m3x3(rgb, options.toXYZ_M);
        if (this.white !== this.base.white) {
          xyz = adapt$1(this.white, this.base.white, xyz);
        }
        return xyz;
      };
      (_b2 = options.fromBase) != null ? _b2 : options.fromBase = (xyz) => {
        xyz = adapt$1(this.base.white, this.white, xyz);
        return multiply_v3_m3x3(xyz, options.fromXYZ_M);
      };
    }
    (_c2 = options.referred) != null ? _c2 : options.referred = "display";
    super(options);
  }
}
function getAll(color, options) {
  color = getColor(color);
  let space = ColorSpace.get(options, options == null ? void 0 : options.space);
  let precision = options == null ? void 0 : options.precision;
  let coords;
  if (!space || color.space.equals(space)) {
    coords = color.coords.slice();
  } else {
    coords = space.from(color);
  }
  return precision === void 0 ? coords : coords.map((coord) => toPrecision(coord, precision));
}
function get(color, prop) {
  var _a2;
  color = getColor(color);
  if (prop === "alpha") {
    return (_a2 = color.alpha) != null ? _a2 : 1;
  }
  let { space, index } = ColorSpace.resolveCoord(prop, color.space);
  let coords = getAll(color, space);
  return coords[index];
}
function setAll(color, space, coords, alpha) {
  color = getColor(color);
  if (Array.isArray(space)) {
    [space, coords, alpha] = [color.space, space, coords];
  }
  space = ColorSpace.get(space);
  color.coords = space === color.space ? coords.slice() : space.to(color.space, coords);
  if (alpha !== void 0) {
    color.alpha = alpha;
  }
  return color;
}
setAll.returns = "color";
function set(color, prop, value) {
  color = getColor(color);
  if (arguments.length === 2 && type(arguments[1]) === "object") {
    let object = arguments[1];
    for (let p2 in object) {
      set(color, p2, object[p2]);
    }
  } else {
    if (typeof value === "function") {
      value = value(get(color, prop));
    }
    if (prop === "alpha") {
      color.alpha = value;
    } else {
      let { space, index } = ColorSpace.resolveCoord(prop, color.space);
      let coords = getAll(color, space);
      coords[index] = value;
      setAll(color, space, coords);
    }
  }
  return color;
}
set.returns = "color";
const XYZ_D50 = new ColorSpace({
  id: "xyz-d50",
  name: "XYZ D50",
  white: "D50",
  base: xyz_d65,
  fromBase: (coords) => adapt$1(xyz_d65.white, "D50", coords),
  toBase: (coords) => adapt$1("D50", xyz_d65.white, coords)
});
const ε$3 = 216 / 24389;
const ε3$1 = 24 / 116;
const κ$2 = 24389 / 27;
let white$3 = WHITES.D50;
const lab = new ColorSpace({
  id: "lab",
  name: "Lab",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    a: {
      refRange: [-125, 125]
    },
    b: {
      refRange: [-125, 125]
    }
  },
  // Assuming XYZ is relative to D50, convert to CIE Lab
  // from CIE standard, which now defines these as a rational fraction
  white: white$3,
  base: XYZ_D50,
  // Convert D50-adapted XYX to Lab
  // CIE 15.3:2004 section 8.2.1.1
  fromBase(XYZ) {
    let xyz = XYZ.map((value, i2) => value / white$3[i2]);
    let f2 = xyz.map((value) => value > ε$3 ? Math.cbrt(value) : (κ$2 * value + 16) / 116);
    let L = 116 * f2[1] - 16;
    let a2 = 500 * (f2[0] - f2[1]);
    let b2 = 200 * (f2[1] - f2[2]);
    return [L, a2, b2];
  },
  // Convert Lab to D50-adapted XYZ
  // Same result as CIE 15.3:2004 Appendix D although the derivation is different
  // http://www.brucelindbloom.com/index.html?Eqn_RGB_XYZ_Matrix.html
  toBase(Lab) {
    let [L, a2, b2] = Lab;
    let f2 = [];
    f2[1] = (L + 16) / 116;
    f2[0] = a2 / 500 + f2[1];
    f2[2] = f2[1] - b2 / 200;
    let xyz = [
      f2[0] > ε3$1 ? Math.pow(f2[0], 3) : (116 * f2[0] - 16) / κ$2,
      Lab[0] > 8 ? Math.pow((Lab[0] + 16) / 116, 3) : Lab[0] / κ$2,
      f2[2] > ε3$1 ? Math.pow(f2[2], 3) : (116 * f2[2] - 16) / κ$2
    ];
    return xyz.map((value, i2) => value * white$3[i2]);
  },
  formats: {
    lab: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
function constrain(angle) {
  if (typeof angle !== "number") {
    return angle;
  }
  return (angle % 360 + 360) % 360;
}
const lch = new ColorSpace({
  id: "lch",
  name: "LCH",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    c: {
      refRange: [0, 150],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: lab,
  fromBase(Lab) {
    if (this.ε === void 0) {
      let range = Object.values(this.base.coords)[1].refRange;
      let extent = range[1] - range[0];
      this.ε = extent / 1e5;
    }
    let [L, a2, b2] = Lab;
    let isAchromatic = Math.abs(a2) < this.ε && Math.abs(b2) < this.ε;
    let h2 = isAchromatic ? null : constrain(Math.atan2(b2, a2) * 180 / Math.PI);
    let C = isAchromatic ? 0 : Math.sqrt(a2 ** 2 + b2 ** 2);
    return [L, C, h2];
  },
  toBase(lch2) {
    let [L, C, h2] = lch2;
    let a2 = null, b2 = null;
    if (!isNone(h2)) {
      C = C < 0 ? 0 : C;
      a2 = C * Math.cos(h2 * Math.PI / 180);
      b2 = C * Math.sin(h2 * Math.PI / 180);
    }
    return [L, a2, b2];
  },
  formats: {
    lch: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});
const Gfactor = 25 ** 7;
const π$1 = Math.PI;
const r2d = 180 / π$1;
const d2r$1 = π$1 / 180;
function pow7(x) {
  const x2 = x * x;
  const x7 = x2 * x2 * x2 * x;
  return x7;
}
function deltaE2000(color, sample, { kL = 1, kC = 1, kH = 1 } = {}) {
  [color, sample] = getColor([color, sample]);
  let [L1, a1, b1] = lab.from(color);
  let C1 = lch.from(lab, [L1, a1, b1])[1];
  let [L2, a2, b2] = lab.from(sample);
  let C2 = lch.from(lab, [L2, a2, b2])[1];
  if (C1 < 0) {
    C1 = 0;
  }
  if (C2 < 0) {
    C2 = 0;
  }
  let Cbar = (C1 + C2) / 2;
  let C7 = pow7(Cbar);
  let G = 0.5 * (1 - Math.sqrt(C7 / (C7 + Gfactor)));
  let adash1 = (1 + G) * a1;
  let adash2 = (1 + G) * a2;
  let Cdash1 = Math.sqrt(adash1 ** 2 + b1 ** 2);
  let Cdash2 = Math.sqrt(adash2 ** 2 + b2 ** 2);
  let h1 = adash1 === 0 && b1 === 0 ? 0 : Math.atan2(b1, adash1);
  let h2 = adash2 === 0 && b2 === 0 ? 0 : Math.atan2(b2, adash2);
  if (h1 < 0) {
    h1 += 2 * π$1;
  }
  if (h2 < 0) {
    h2 += 2 * π$1;
  }
  h1 *= r2d;
  h2 *= r2d;
  let ΔL = L2 - L1;
  let ΔC = Cdash2 - Cdash1;
  let hdiff = h2 - h1;
  let hsum = h1 + h2;
  let habs = Math.abs(hdiff);
  let Δh;
  if (Cdash1 * Cdash2 === 0) {
    Δh = 0;
  } else if (habs <= 180) {
    Δh = hdiff;
  } else if (hdiff > 180) {
    Δh = hdiff - 360;
  } else if (hdiff < -180) {
    Δh = hdiff + 360;
  } else {
    defaults.warn("the unthinkable has happened");
  }
  let ΔH = 2 * Math.sqrt(Cdash2 * Cdash1) * Math.sin(Δh * d2r$1 / 2);
  let Ldash = (L1 + L2) / 2;
  let Cdash = (Cdash1 + Cdash2) / 2;
  let Cdash7 = pow7(Cdash);
  let hdash;
  if (Cdash1 * Cdash2 === 0) {
    hdash = hsum;
  } else if (habs <= 180) {
    hdash = hsum / 2;
  } else if (hsum < 360) {
    hdash = (hsum + 360) / 2;
  } else {
    hdash = (hsum - 360) / 2;
  }
  let lsq = (Ldash - 50) ** 2;
  let SL = 1 + 0.015 * lsq / Math.sqrt(20 + lsq);
  let SC = 1 + 0.045 * Cdash;
  let T = 1;
  T -= 0.17 * Math.cos((hdash - 30) * d2r$1);
  T += 0.24 * Math.cos(2 * hdash * d2r$1);
  T += 0.32 * Math.cos((3 * hdash + 6) * d2r$1);
  T -= 0.2 * Math.cos((4 * hdash - 63) * d2r$1);
  let SH = 1 + 0.015 * Cdash * T;
  let Δθ = 30 * Math.exp(-1 * ((hdash - 275) / 25) ** 2);
  let RC = 2 * Math.sqrt(Cdash7 / (Cdash7 + Gfactor));
  let RT = -1 * Math.sin(2 * Δθ * d2r$1) * RC;
  let dE = (ΔL / (kL * SL)) ** 2;
  dE += (ΔC / (kC * SC)) ** 2;
  dE += (ΔH / (kH * SH)) ** 2;
  dE += RT * (ΔC / (kC * SC)) * (ΔH / (kH * SH));
  return Math.sqrt(dE);
}
const XYZtoLMS_M$1 = [
  [0.819022437996703, 0.3619062600528904, -0.1288737815209879],
  [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
  [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]
];
const LMStoXYZ_M$1 = [
  [1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
  [-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
  [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816]
];
const LMStoLab_M = [
  [0.210454268309314, 0.7936177747023054, -0.0040720430116193],
  [1.9779985324311684, -2.42859224204858, 0.450593709617411],
  [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]
];
const LabtoLMS_M = [
  [1, 0.3963377773761749, 0.2158037573099136],
  [1, -0.1055613458156586, -0.0638541728258133],
  [1, -0.0894841775298119, -1.2914855480194092]
];
const Oklab = new ColorSpace({
  id: "oklab",
  name: "Oklab",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    a: {
      refRange: [-0.4, 0.4]
    },
    b: {
      refRange: [-0.4, 0.4]
    }
  },
  // Note that XYZ is relative to D65
  white: "D65",
  base: xyz_d65,
  fromBase(XYZ) {
    let LMS = multiply_v3_m3x3(XYZ, XYZtoLMS_M$1);
    LMS[0] = Math.cbrt(LMS[0]);
    LMS[1] = Math.cbrt(LMS[1]);
    LMS[2] = Math.cbrt(LMS[2]);
    return multiply_v3_m3x3(LMS, LMStoLab_M, LMS);
  },
  toBase(OKLab) {
    let LMSg = multiply_v3_m3x3(OKLab, LabtoLMS_M);
    LMSg[0] = LMSg[0] ** 3;
    LMSg[1] = LMSg[1] ** 3;
    LMSg[2] = LMSg[2] ** 3;
    return multiply_v3_m3x3(LMSg, LMStoXYZ_M$1, LMSg);
  },
  formats: {
    oklab: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
function deltaEOK(color, sample) {
  [color, sample] = getColor([color, sample]);
  let [L1, a1, b1] = Oklab.from(color);
  let [L2, a2, b2] = Oklab.from(sample);
  let ΔL = L1 - L2;
  let Δa = a1 - a2;
  let Δb = b1 - b2;
  return Math.sqrt(ΔL ** 2 + Δa ** 2 + Δb ** 2);
}
const ε$2 = 75e-6;
function inGamut(color, space, { epsilon = ε$2 } = {}) {
  color = getColor(color);
  if (!space) {
    space = color.space;
  }
  space = ColorSpace.get(space);
  let coords = color.coords;
  if (space !== color.space) {
    coords = space.from(color);
  }
  return space.inGamut(coords, { epsilon });
}
function clone(color) {
  return {
    space: color.space,
    coords: (
      /** @type {Coords} */
      color.coords.slice()
    ),
    alpha: color.alpha
  };
}
function distance(color1, color2, space = "lab") {
  space = ColorSpace.get(space);
  let coords1 = space.from(color1);
  let coords2 = space.from(color2);
  return Math.sqrt(
    coords1.reduce((acc, c12, i2) => {
      let c22 = coords2[i2];
      if (isNone(c12) || isNone(c22)) {
        return acc;
      }
      return acc + (c22 - c12) ** 2;
    }, 0)
  );
}
function deltaE76(color, sample) {
  return distance(color, sample, "lab");
}
const π = Math.PI;
const d2r = π / 180;
function deltaECMC(color, sample, { l: l2 = 2, c: c4 = 1 } = {}) {
  [color, sample] = getColor([color, sample]);
  let [L1, a1, b1] = lab.from(color);
  let [, C1, H1] = lch.from(lab, [L1, a1, b1]);
  let [L2, a2, b2] = lab.from(sample);
  let C2 = lch.from(lab, [L2, a2, b2])[1];
  if (C1 < 0) {
    C1 = 0;
  }
  if (C2 < 0) {
    C2 = 0;
  }
  let ΔL = L1 - L2;
  let ΔC = C1 - C2;
  let Δa = a1 - a2;
  let Δb = b1 - b2;
  let H2 = Δa ** 2 + Δb ** 2 - ΔC ** 2;
  let SL = 0.511;
  if (L1 >= 16) {
    SL = 0.040975 * L1 / (1 + 0.01765 * L1);
  }
  let SC = 0.0638 * C1 / (1 + 0.0131 * C1) + 0.638;
  let T;
  if (isNone(H1)) {
    H1 = 0;
  }
  if (H1 >= 164 && H1 <= 345) {
    T = 0.56 + Math.abs(0.2 * Math.cos((H1 + 168) * d2r));
  } else {
    T = 0.36 + Math.abs(0.4 * Math.cos((H1 + 35) * d2r));
  }
  let C4 = Math.pow(C1, 4);
  let F = Math.sqrt(C4 / (C4 + 1900));
  let SH = SC * (F * T + 1 - F);
  let dE = (ΔL / (l2 * SL)) ** 2;
  dE += (ΔC / (c4 * SC)) ** 2;
  dE += H2 / SH ** 2;
  return Math.sqrt(dE);
}
const Yw = 203;
const XYZ_Abs_D65 = new ColorSpace({
  // Absolute CIE XYZ, with a D65 whitepoint,
  // as used in most HDR colorspaces as a starting point.
  // SDR spaces are converted per BT.2048
  // so that diffuse, media white is 203 cd/m²
  id: "xyz-abs-d65",
  cssId: "--xyz-abs-d65",
  name: "Absolute XYZ D65",
  coords: {
    x: {
      refRange: [0, 9504.7],
      name: "Xa"
    },
    y: {
      refRange: [0, 1e4],
      name: "Ya"
    },
    z: {
      refRange: [0, 10888.3],
      name: "Za"
    }
  },
  base: xyz_d65,
  fromBase(XYZ) {
    return XYZ.map((v2) => v2 * Yw);
  },
  toBase(AbsXYZ) {
    return AbsXYZ.map((v2) => v2 / Yw);
  }
});
const b = 1.15;
const g = 0.66;
const n = 2610 / 2 ** 14;
const ninv = 2 ** 14 / 2610;
const c1$1 = 3424 / 2 ** 12;
const c2$1 = 2413 / 2 ** 7;
const c3$1 = 2392 / 2 ** 7;
const p = 1.7 * 2523 / 2 ** 5;
const pinv = 2 ** 5 / (1.7 * 2523);
const d = -0.56;
const d0 = 16295499532821565e-27;
const XYZtoCone_M = [
  [0.41478972, 0.579999, 0.014648],
  [-0.20151, 1.120649, 0.0531008],
  [-0.0166008, 0.2648, 0.6684799]
];
const ConetoXYZ_M = [
  [1.9242264357876067, -1.0047923125953657, 0.037651404030618],
  [0.35031676209499907, 0.7264811939316552, -0.06538442294808501],
  [-0.09098281098284752, -0.3127282905230739, 1.5227665613052603]
];
const ConetoIab_M = [
  [0.5, 0.5, 0],
  [3.524, -4.066708, 0.542708],
  [0.199076, 1.096799, -1.295875]
];
const IabtoCone_M = [
  [1, 0.13860504327153927, 0.05804731615611883],
  [1, -0.1386050432715393, -0.058047316156118904],
  [1, -0.09601924202631895, -0.811891896056039]
];
const Jzazbz = new ColorSpace({
  id: "jzazbz",
  name: "Jzazbz",
  coords: {
    jz: {
      refRange: [0, 1],
      name: "Jz"
    },
    az: {
      refRange: [-0.21, 0.21]
    },
    bz: {
      refRange: [-0.21, 0.21]
    }
  },
  base: XYZ_Abs_D65,
  fromBase(XYZ) {
    let [Xa, Ya, Za] = XYZ;
    let Xm = b * Xa - (b - 1) * Za;
    let Ym = g * Ya - (g - 1) * Xa;
    let LMS = multiply_v3_m3x3([Xm, Ym, Za], XYZtoCone_M);
    let PQLMS = (
      /** @type {Vector3} } */
      LMS.map(function(val) {
        let num = c1$1 + c2$1 * spow(val / 1e4, n);
        let denom = 1 + c3$1 * spow(val / 1e4, n);
        return spow(num / denom, p);
      })
    );
    let [Iz, az, bz] = multiply_v3_m3x3(PQLMS, ConetoIab_M);
    let Jz = (1 + d) * Iz / (1 + d * Iz) - d0;
    return [Jz, az, bz];
  },
  toBase(Jzazbz2) {
    let [Jz, az, bz] = Jzazbz2;
    let Iz = (Jz + d0) / (1 + d - d * (Jz + d0));
    let PQLMS = multiply_v3_m3x3([Iz, az, bz], IabtoCone_M);
    let LMS = (
      /** @type {Vector3} } */
      PQLMS.map(function(val) {
        let num = c1$1 - spow(val, pinv);
        let denom = c3$1 * spow(val, pinv) - c2$1;
        let x = 1e4 * spow(num / denom, ninv);
        return x;
      })
    );
    let [Xm, Ym, Za] = multiply_v3_m3x3(LMS, ConetoXYZ_M);
    let Xa = (Xm + (b - 1) * Za) / b;
    let Ya = (Ym + (g - 1) * Xa) / g;
    return [Xa, Ya, Za];
  },
  formats: {
    // https://drafts.csswg.org/css-color-hdr/#Jzazbz
    jzazbz: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
const jzczhz = new ColorSpace({
  id: "jzczhz",
  name: "JzCzHz",
  coords: {
    jz: {
      refRange: [0, 1],
      name: "Jz"
    },
    cz: {
      refRange: [0, 0.26],
      name: "Chroma"
    },
    hz: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: Jzazbz,
  fromBase: lch.fromBase,
  toBase: lch.toBase,
  formats: {
    // https://drafts.csswg.org/css-color-hdr/#JzCzhz
    jzczhz: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});
function deltaEJz(color, sample) {
  [color, sample] = getColor([color, sample]);
  let [Jz1, Cz1, Hz1] = jzczhz.from(color);
  let [Jz2, Cz2, Hz2] = jzczhz.from(sample);
  let ΔJ = Jz1 - Jz2;
  let ΔC = Cz1 - Cz2;
  if (isNone(Hz1) && isNone(Hz2)) {
    Hz1 = 0;
    Hz2 = 0;
  } else if (isNone(Hz1)) {
    Hz1 = Hz2;
  } else if (isNone(Hz2)) {
    Hz2 = Hz1;
  }
  let Δh = Hz1 - Hz2;
  let ΔH = 2 * Math.sqrt(Cz1 * Cz2) * Math.sin(Δh / 2 * (Math.PI / 180));
  return Math.sqrt(ΔJ ** 2 + ΔC ** 2 + ΔH ** 2);
}
const c1 = 3424 / 4096;
const c2 = 2413 / 128;
const c3 = 2392 / 128;
const m1$1 = 2610 / 16384;
const m2 = 2523 / 32;
const im1 = 16384 / 2610;
const im2 = 32 / 2523;
const XYZtoLMS_M = [
  [0.3592832590121217, 0.6976051147779502, -0.035891593232029],
  [-0.1920808463704993, 1.100476797037432, 0.0753748658519118],
  [0.0070797844607479, 0.0748396662186362, 0.8433265453898765]
];
const LMStoIPT_M = [
  [2048 / 4096, 2048 / 4096, 0],
  [6610 / 4096, -13613 / 4096, 7003 / 4096],
  [17933 / 4096, -17390 / 4096, -543 / 4096]
];
const IPTtoLMS_M = [
  [0.9999999999999998, 0.0086090370379328, 0.111029625003026],
  [0.9999999999999998, -0.0086090370379328, -0.1110296250030259],
  [0.9999999999999998, 0.5600313357106791, -0.3206271749873188]
];
const LMStoXYZ_M = [
  [2.0701522183894223, -1.3263473389671563, 0.2066510476294053],
  [0.3647385209748072, 0.6805660249472273, -0.0453045459220347],
  [-0.0497472075358123, -0.0492609666966131, 1.1880659249923042]
];
const ictcp = new ColorSpace({
  id: "ictcp",
  name: "ICTCP",
  // From BT.2100-2 page 7:
  // During production, signal values are expected to exceed the
  // range E′ = [0.0 : 1.0]. This provides processing headroom and avoids
  // signal degradation during cascaded processing. Such values of E′,
  // below 0.0 or exceeding 1.0, should not be clipped during production
  // and exchange.
  // Values below 0.0 should not be clipped in reference displays (even
  // though they represent “negative” light) to allow the black level of
  // the signal (LB) to be properly set using test signals known as “PLUGE”
  coords: {
    i: {
      refRange: [0, 1],
      // Constant luminance,
      name: "I"
    },
    ct: {
      refRange: [-0.5, 0.5],
      // Full BT.2020 gamut in range [-0.5, 0.5]
      name: "CT"
    },
    cp: {
      refRange: [-0.5, 0.5],
      name: "CP"
    }
  },
  base: XYZ_Abs_D65,
  fromBase(XYZ) {
    let LMS = multiply_v3_m3x3(XYZ, XYZtoLMS_M);
    return LMStoICtCp(LMS);
  },
  toBase(ICtCp) {
    let LMS = ICtCptoLMS(ICtCp);
    return multiply_v3_m3x3(LMS, LMStoXYZ_M);
  },
  formats: {
    ictcp: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
function LMStoICtCp(LMS) {
  let PQLMS = (
    /** @type {Vector3} */
    LMS.map(function(val) {
      let num = c1 + c2 * (val / 1e4) ** m1$1;
      let denom = 1 + c3 * (val / 1e4) ** m1$1;
      return (num / denom) ** m2;
    })
  );
  return multiply_v3_m3x3(PQLMS, LMStoIPT_M);
}
function ICtCptoLMS(ICtCp) {
  let PQLMS = multiply_v3_m3x3(ICtCp, IPTtoLMS_M);
  let LMS = (
    /** @type {Vector3} */
    PQLMS.map(function(val) {
      let num = Math.max(val ** im2 - c1, 0);
      let denom = c2 - c3 * val ** im2;
      return 1e4 * (num / denom) ** im1;
    })
  );
  return LMS;
}
function deltaEITP(color, sample) {
  [color, sample] = getColor([color, sample]);
  let [I1, T1, P1] = ictcp.from(color);
  let [I2, T2, P2] = ictcp.from(sample);
  return 720 * Math.sqrt((I1 - I2) ** 2 + 0.25 * (T1 - T2) ** 2 + (P1 - P2) ** 2);
}
function deltaEOK2(color, sample) {
  [color, sample] = getColor([color, sample]);
  let abscale = 2;
  let [L1, a1, b1] = Oklab.from(color);
  let [L2, a2, b2] = Oklab.from(sample);
  let ΔL = L1 - L2;
  let Δa = abscale * (a1 - a2);
  let Δb = abscale * (b1 - b2);
  return Math.sqrt(ΔL ** 2 + Δa ** 2 + Δb ** 2);
}
const white$2 = WHITES.D65;
const adaptedCoef = 0.42;
const adaptedCoefInv = 1 / adaptedCoef;
const tau$1 = 2 * Math.PI;
const cat16 = [
  [0.401288, 0.650173, -0.051461],
  [-0.250268, 1.204414, 0.045854],
  [-2079e-6, 0.048952, 0.953127]
];
const cat16Inv = [
  [1.8620678550872327, -1.0112546305316843, 0.14918677544445175],
  [0.38752654323613717, 0.6214474419314753, -0.008973985167612518],
  [-0.015841498849333856, -0.03412293802851557, 1.0499644368778496]
];
const m1 = [
  [460, 451, 288],
  [460, -891, -261],
  [460, -220, -6300]
];
const surroundMap = {
  dark: [0.8, 0.525, 0.8],
  dim: [0.9, 0.59, 0.9],
  average: [1, 0.69, 1]
};
const hueQuadMap = {
  // Red, Yellow, Green, Blue, Red
  h: [20.14, 90, 164.25, 237.53, 380.14],
  e: [0.8, 0.7, 1, 1.2, 0.8],
  H: [0, 100, 200, 300, 400]
};
const rad2deg = 180 / Math.PI;
const deg2rad$1 = Math.PI / 180;
function adapt(coords, fl) {
  const temp = (
    /** @type {[number, number, number]} */
    coords.map((c4) => {
      const x = spow(fl * Math.abs(c4) * 0.01, adaptedCoef);
      return 400 * copySign(x, c4) / (x + 27.13);
    })
  );
  return temp;
}
function unadapt(adapted, fl) {
  const constant = 100 / fl * 27.13 ** adaptedCoefInv;
  return (
    /** @type {[number, number, number]} */
    adapted.map((c4) => {
      const cabs = Math.abs(c4);
      return copySign(constant * spow(cabs / (400 - cabs), adaptedCoefInv), c4);
    })
  );
}
function hueQuadrature(h2) {
  let hp = constrain(h2);
  if (hp <= hueQuadMap.h[0]) {
    hp += 360;
  }
  const i2 = bisectLeft(hueQuadMap.h, hp) - 1;
  const [hi, hii] = hueQuadMap.h.slice(i2, i2 + 2);
  const [ei, eii] = hueQuadMap.e.slice(i2, i2 + 2);
  const Hi = hueQuadMap.H[i2];
  const t2 = (hp - hi) / ei;
  return Hi + 100 * t2 / (t2 + (hii - hp) / eii);
}
function invHueQuadrature(H) {
  let Hp = (H % 400 + 400) % 400;
  const i2 = Math.floor(0.01 * Hp);
  Hp = Hp % 100;
  const [hi, hii] = hueQuadMap.h.slice(i2, i2 + 2);
  const [ei, eii] = hueQuadMap.e.slice(i2, i2 + 2);
  return constrain((Hp * (eii * hi - ei * hii) - 100 * hi * eii) / (Hp * (eii - ei) - 100 * eii));
}
function environment(refWhite, adaptingLuminance, backgroundLuminance, surround, discounting) {
  const env = {};
  env.discounting = discounting;
  env.refWhite = refWhite;
  env.surround = surround;
  const xyzW = (
    /** @type {Vector3} */
    refWhite.map((c4) => {
      return c4 * 100;
    })
  );
  env.la = adaptingLuminance;
  env.yb = backgroundLuminance;
  const yw = xyzW[1];
  const rgbW = multiply_v3_m3x3(xyzW, cat16);
  let values = surroundMap[env.surround];
  const f2 = values[0];
  env.c = values[1];
  env.nc = values[2];
  const k = 1 / (5 * env.la + 1);
  const k4 = k ** 4;
  env.fl = k4 * env.la + 0.1 * (1 - k4) * (1 - k4) * Math.cbrt(5 * env.la);
  env.flRoot = env.fl ** 0.25;
  env.n = env.yb / yw;
  env.z = 1.48 + Math.sqrt(env.n);
  env.nbb = 0.725 * env.n ** -0.2;
  env.ncb = env.nbb;
  const d2 = Math.max(Math.min(f2 * (1 - 1 / 3.6 * Math.exp((-env.la - 42) / 92)), 1), 0);
  env.dRgb = /** @type {[number, number, number]} */
  rgbW.map((c4) => {
    return interpolate(1, yw / c4, d2);
  });
  env.dRgbInv = /** @type {[number, number, number]} */
  env.dRgb.map((c4) => {
    return 1 / c4;
  });
  const rgbCW = (
    /** @type {[number, number, number]} */
    rgbW.map((c4, i2) => {
      return c4 * env.dRgb[i2];
    })
  );
  const rgbAW = adapt(rgbCW, env.fl);
  env.aW = env.nbb * (2 * rgbAW[0] + rgbAW[1] + 0.05 * rgbAW[2]);
  return env;
}
const viewingConditions$1 = environment(white$2, 64 / Math.PI * 0.2, 20, "average", false);
function fromCam16(cam16, env) {
  if (!(cam16.J !== void 0 ^ cam16.Q !== void 0)) {
    throw new Error("Conversion requires one and only one: 'J' or 'Q'");
  }
  if (!(cam16.C !== void 0 ^ cam16.M !== void 0 ^ cam16.s !== void 0)) {
    throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");
  }
  if (!(cam16.h !== void 0 ^ cam16.H !== void 0)) {
    throw new Error("Conversion requires one and only one: 'h' or 'H'");
  }
  if (cam16.J === 0 || cam16.Q === 0) {
    return [0, 0, 0];
  }
  let hRad = 0;
  if (cam16.h !== void 0) {
    hRad = constrain(cam16.h) * deg2rad$1;
  } else {
    hRad = invHueQuadrature(cam16.H) * deg2rad$1;
  }
  const cosh = Math.cos(hRad);
  const sinh = Math.sin(hRad);
  let Jroot = 0;
  if (cam16.J !== void 0) {
    Jroot = spow(cam16.J, 1 / 2) * 0.1;
  } else if (cam16.Q !== void 0) {
    Jroot = 0.25 * env.c * cam16.Q / ((env.aW + 4) * env.flRoot);
  }
  let alpha = 0;
  if (cam16.C !== void 0) {
    alpha = cam16.C / Jroot;
  } else if (cam16.M !== void 0) {
    alpha = cam16.M / env.flRoot / Jroot;
  } else if (cam16.s !== void 0) {
    alpha = 4e-4 * cam16.s ** 2 * (env.aW + 4) / env.c;
  }
  const t2 = spow(alpha * Math.pow(1.64 - Math.pow(0.29, env.n), -0.73), 10 / 9);
  const et = 0.25 * (Math.cos(hRad + 2) + 3.8);
  const A = env.aW * spow(Jroot, 2 / env.c / env.z);
  const p1 = 5e4 / 13 * env.nc * env.ncb * et;
  const p2 = A / env.nbb;
  const r2 = 23 * (p2 + 0.305) * zdiv(t2, 23 * p1 + t2 * (11 * cosh + 108 * sinh));
  const a2 = r2 * cosh;
  const b2 = r2 * sinh;
  const rgb_c = unadapt(
    /** @type {Vector3} */
    multiply_v3_m3x3([p2, a2, b2], m1).map((c4) => {
      return c4 * 1 / 1403;
    }),
    env.fl
  );
  return (
    /** @type {Vector3} */
    multiply_v3_m3x3(
      /** @type {Vector3} */
      rgb_c.map((c4, i2) => {
        return c4 * env.dRgbInv[i2];
      }),
      cat16Inv
    ).map((c4) => {
      return c4 / 100;
    })
  );
}
function toCam16(xyzd65, env) {
  const xyz100 = (
    /** @type {Vector3} */
    xyzd65.map((c4) => {
      return c4 * 100;
    })
  );
  const rgbA = adapt(
    /** @type {[number, number, number]} */
    multiply_v3_m3x3(xyz100, cat16).map((c4, i2) => {
      return c4 * env.dRgb[i2];
    }),
    env.fl
  );
  const a2 = rgbA[0] + (-12 * rgbA[1] + rgbA[2]) / 11;
  const b2 = (rgbA[0] + rgbA[1] - 2 * rgbA[2]) / 9;
  const hRad = (Math.atan2(b2, a2) % tau$1 + tau$1) % tau$1;
  const et = 0.25 * (Math.cos(hRad + 2) + 3.8);
  const t2 = 5e4 / 13 * env.nc * env.ncb * zdiv(et * Math.sqrt(a2 ** 2 + b2 ** 2), rgbA[0] + rgbA[1] + 1.05 * rgbA[2] + 0.305);
  const alpha = spow(t2, 0.9) * Math.pow(1.64 - Math.pow(0.29, env.n), 0.73);
  const A = env.nbb * (2 * rgbA[0] + rgbA[1] + 0.05 * rgbA[2]);
  const Jroot = spow(A / env.aW, 0.5 * env.c * env.z);
  const J = 100 * spow(Jroot, 2);
  const Q = 4 / env.c * Jroot * (env.aW + 4) * env.flRoot;
  const C = alpha * Jroot;
  const M = C * env.flRoot;
  const h2 = constrain(hRad * rad2deg);
  const H = hueQuadrature(h2);
  const s2 = 50 * spow(env.c * alpha / (env.aW + 4), 1 / 2);
  return { J, C, h: h2, s: s2, Q, M, H };
}
new ColorSpace({
  id: "cam16-jmh",
  cssId: "--cam16-jmh",
  name: "CAM16-JMh",
  coords: {
    j: {
      refRange: [0, 100],
      name: "J"
    },
    m: {
      refRange: [0, 105],
      name: "Colorfulness"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: xyz_d65,
  fromBase(xyz) {
    if (this.ε === void 0) {
      this.ε = Object.values(this.coords)[1].refRange[1] / 1e5;
    }
    const cam16 = toCam16(xyz, viewingConditions$1);
    const isAchromatic = Math.abs(cam16.M) < this.ε;
    return [cam16.J, isAchromatic ? 0 : cam16.M, isAchromatic ? null : cam16.h];
  },
  toBase(cam16) {
    return fromCam16({ J: cam16[0], M: cam16[1], h: cam16[2] }, viewingConditions$1);
  }
});
const white$1 = WHITES.D65;
const ε$1 = 216 / 24389;
const κ$1 = 24389 / 27;
function toLstar(y2) {
  const fy = y2 > ε$1 ? Math.cbrt(y2) : (κ$1 * y2 + 16) / 116;
  return 116 * fy - 16;
}
function fromLstar(lstar) {
  return lstar > 8 ? Math.pow((lstar + 16) / 116, 3) : lstar / κ$1;
}
function fromHct(coords, env) {
  let [h2, c4, t2] = coords;
  let xyz = [];
  let j = 0;
  if (t2 === 0) {
    return [0, 0, 0];
  }
  let y2 = fromLstar(t2);
  if (t2 > 0) {
    j = 0.00379058511492914 * t2 ** 2 + 0.608983189401032 * t2 + 0.9155088574762233;
  } else {
    j = 9514440756550361e-21 * t2 ** 2 + 0.08693057439788597 * t2 - 21.928975842194614;
  }
  const threshold = 2e-12;
  const max_attempts = 15;
  let attempt = 0;
  let last = Infinity;
  while (attempt <= max_attempts) {
    xyz = fromCam16({ J: j, C: c4, h: h2 }, env);
    const delta = Math.abs(xyz[1] - y2);
    if (delta < last) {
      if (delta <= threshold) {
        return xyz;
      }
      last = delta;
    }
    j = j - (xyz[1] - y2) * j / (2 * xyz[1]);
    attempt += 1;
  }
  return fromCam16({ J: j, C: c4, h: h2 }, env);
}
function toHct(xyz, env) {
  const t2 = toLstar(xyz[1]);
  if (t2 === 0) {
    return [0, 0, 0];
  }
  const cam16 = toCam16(xyz, viewingConditions);
  return [constrain(cam16.h), cam16.C, t2];
}
const viewingConditions = environment(
  white$1,
  200 / Math.PI * fromLstar(50),
  fromLstar(50) * 100,
  "average",
  false
);
const hct = new ColorSpace({
  id: "hct",
  name: "HCT",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    c: {
      refRange: [0, 145],
      name: "Colorfulness"
    },
    t: {
      refRange: [0, 100],
      name: "Tone"
    }
  },
  base: xyz_d65,
  fromBase(xyz) {
    if (this.ε === void 0) {
      this.ε = Object.values(this.coords)[1].refRange[1] / 1e5;
    }
    let hct2 = toHct(xyz);
    if (hct2[1] < this.ε) {
      hct2[1] = 0;
      hct2[0] = null;
    }
    return hct2;
  },
  toBase(hct2) {
    return fromHct(hct2, viewingConditions);
  },
  formats: {
    color: {
      id: "--hct",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});
const deg2rad = Math.PI / 180;
const ucsCoeff = [1, 7e-3, 0.0228];
function convertUcsAb(coords) {
  if (coords[1] < 0) {
    coords = hct.fromBase(hct.toBase(coords));
  }
  const M = Math.log(Math.max(1 + ucsCoeff[2] * coords[1] * viewingConditions.flRoot, 1)) / ucsCoeff[2];
  const hrad = coords[0] * deg2rad;
  const a2 = M * Math.cos(hrad);
  const b2 = M * Math.sin(hrad);
  return [coords[2], a2, b2];
}
function deltaEHCT(color, sample) {
  [color, sample] = getColor([color, sample]);
  let [t1, a1, b1] = convertUcsAb(hct.from(color));
  let [t2, a2, b2] = convertUcsAb(hct.from(sample));
  return Math.sqrt((t1 - t2) ** 2 + (a1 - a2) ** 2 + (b1 - b2) ** 2);
}
const deltaEMethods = {
  deltaE76,
  deltaECMC,
  deltaE2000,
  deltaEJz,
  deltaEITP,
  deltaEOK,
  deltaEOK2,
  deltaEHCT
};
function calcEpsilon(jnd) {
  const order = !jnd ? 0 : Math.floor(Math.log10(Math.abs(jnd)));
  return Math.max(parseFloat(`1e${order - 2}`), 1e-6);
}
const GMAPPRESET = {
  hct: {
    method: "hct.c",
    jnd: 2,
    deltaEMethod: "hct",
    blackWhiteClamp: {}
  },
  "hct-tonal": {
    method: "hct.c",
    jnd: 0,
    deltaEMethod: "hct",
    blackWhiteClamp: { channel: "hct.t", min: 0, max: 100 }
  }
};
function toGamut(color, {
  method = defaults.gamut_mapping,
  space = void 0,
  deltaEMethod = "",
  jnd = 2,
  blackWhiteClamp = void 0
} = {}) {
  color = getColor(color);
  if (isString(arguments[1])) {
    space = arguments[1];
  } else if (!space) {
    space = color.space;
  }
  space = ColorSpace.get(space);
  if (inGamut(color, space, { epsilon: 0 })) {
    return (
      /** @type {PlainColorObject} */
      color
    );
  }
  let spaceColor;
  if (method === "css") {
    spaceColor = toGamutCSS(color, { space });
  } else {
    if (method !== "clip" && !inGamut(color, space)) {
      if (Object.prototype.hasOwnProperty.call(GMAPPRESET, method)) {
        ({ method, jnd, deltaEMethod, blackWhiteClamp } = GMAPPRESET[method]);
      }
      let de = deltaE2000;
      if (deltaEMethod !== "") {
        for (let m in deltaEMethods) {
          if ("deltae" + deltaEMethod.toLowerCase() === m.toLowerCase()) {
            de = deltaEMethods[m];
            break;
          }
        }
      }
      if (jnd === 0) {
        jnd = 1e-16;
      }
      let clipped = toGamut(to(color, space), { method: "clip", space });
      if (de(color, clipped) > jnd) {
        if (blackWhiteClamp && Object.keys(blackWhiteClamp).length === 3) {
          let channelMeta = ColorSpace.resolveCoord(blackWhiteClamp.channel);
          let channel = get(to(color, channelMeta.space), channelMeta.id);
          if (isNone(channel)) {
            channel = 0;
          }
          if (channel >= blackWhiteClamp.max) {
            return to({ space: "xyz-d65", coords: WHITES["D65"] }, color.space);
          } else if (channel <= blackWhiteClamp.min) {
            return to({ space: "xyz-d65", coords: [0, 0, 0] }, color.space);
          }
        }
        let coordMeta = ColorSpace.resolveCoord(method);
        let mapSpace = coordMeta.space;
        let coordId = coordMeta.id;
        let mappedColor = to(color, mapSpace);
        mappedColor.coords.forEach((c4, i2) => {
          if (isNone(c4)) {
            mappedColor.coords[i2] = 0;
          }
        });
        let bounds = coordMeta.range || coordMeta.refRange;
        let min = bounds[0];
        let ε2 = calcEpsilon(jnd);
        let low = min;
        let high = get(mappedColor, coordId);
        while (high - low > ε2) {
          let clipped2 = clone(mappedColor);
          clipped2 = toGamut(clipped2, { space, method: "clip" });
          let deltaE = de(mappedColor, clipped2);
          if (deltaE - jnd < ε2) {
            low = get(mappedColor, coordId);
          } else {
            high = get(mappedColor, coordId);
          }
          set(mappedColor, coordId, (low + high) / 2);
        }
        spaceColor = to(mappedColor, space);
      } else {
        spaceColor = clipped;
      }
    } else {
      spaceColor = to(color, space);
    }
    if (method === "clip" || // Dumb coord clipping
    // finish off smarter gamut mapping with clip to get rid of ε, see #17
    !inGamut(spaceColor, space, { epsilon: 0 })) {
      let bounds = Object.values(space.coords).map((c4) => c4.range || []);
      spaceColor.coords = /** @type {[number, number, number]} */
      spaceColor.coords.map((c4, i2) => {
        let [min, max2] = bounds[i2];
        if (min !== void 0) {
          c4 = Math.max(min, c4);
        }
        if (max2 !== void 0) {
          c4 = Math.min(c4, max2);
        }
        return c4;
      });
    }
  }
  if (space !== color.space) {
    spaceColor = to(spaceColor, color.space);
  }
  color.coords = spaceColor.coords;
  return (
    /** @type {PlainColorObject} */
    color
  );
}
toGamut.returns = "color";
const COLORS = {
  WHITE: { space: Oklab, coords: [1, 0, 0], alpha: 1 },
  BLACK: { space: Oklab, coords: [0, 0, 0], alpha: 1 }
};
function toGamutCSS(origin, { space } = {}) {
  const JND = 0.02;
  const ε2 = 1e-4;
  origin = getColor(origin);
  if (!space) {
    space = origin.space;
  }
  space = ColorSpace.get(space);
  const oklchSpace = ColorSpace.get("oklch");
  if (space.isUnbounded) {
    return to(origin, space);
  }
  const origin_OKLCH = to(origin, oklchSpace);
  let L = origin_OKLCH.coords[0];
  if (L >= 1) {
    const white2 = to(COLORS.WHITE, space);
    white2.alpha = origin.alpha;
    return to(white2, space);
  }
  if (L <= 0) {
    const black = to(COLORS.BLACK, space);
    black.alpha = origin.alpha;
    return to(black, space);
  }
  if (inGamut(origin_OKLCH, space, { epsilon: 0 })) {
    return to(origin_OKLCH, space);
  }
  function clip(_color2) {
    const destColor = to(_color2, space);
    const spaceCoords = Object.values(
      /** @type {ColorSpace} */
      space.coords
    );
    destColor.coords = /** @type {[number, number, number]} */
    destColor.coords.map((coord, index) => {
      if ("range" in spaceCoords[index]) {
        const [min2, max3] = spaceCoords[index].range;
        return clamp$1(min2, coord, max3);
      }
      return coord;
    });
    return destColor;
  }
  let min = 0;
  let max2 = origin_OKLCH.coords[1];
  let min_inGamut = true;
  let current = clone(origin_OKLCH);
  let clipped = clip(current);
  let E2 = deltaEOK(clipped, current);
  if (E2 < JND) {
    return clipped;
  }
  while (max2 - min > ε2) {
    const chroma = (min + max2) / 2;
    current.coords[1] = chroma;
    if (min_inGamut && inGamut(current, space, { epsilon: 0 })) {
      min = chroma;
    } else {
      clipped = clip(current);
      E2 = deltaEOK(clipped, current);
      if (E2 < JND) {
        if (JND - E2 < ε2) {
          break;
        } else {
          min_inGamut = false;
          min = chroma;
        }
      } else {
        max2 = chroma;
      }
    }
  }
  return clipped;
}
function to(color, space, { inGamut: inGamut2 } = {}) {
  color = getColor(color);
  space = ColorSpace.get(space);
  let coords = space.from(color);
  let ret = { space, coords, alpha: color.alpha };
  if (inGamut2) {
    ret = toGamut(ret, inGamut2 === true ? void 0 : inGamut2);
  }
  return ret;
}
to.returns = "color";
function serialize(color, options = {}) {
  var _a2, _b2, _c2, _d2;
  let {
    precision = defaults.precision,
    format,
    inGamut: inGamut$1 = true,
    coords: coordFormat,
    alpha: alphaFormat,
    commas
  } = options;
  let ret;
  let colorWithMeta = (
    /** @type {PlainColorObject & ParseOptions} */
    getColor(color)
  );
  let formatId = format;
  let parseMeta = colorWithMeta.parseMeta;
  if (parseMeta && !format) {
    if (parseMeta.format.canSerialize()) {
      format = parseMeta.format;
      formatId = parseMeta.formatId;
    }
    coordFormat != null ? coordFormat : coordFormat = parseMeta.types;
    alphaFormat != null ? alphaFormat : alphaFormat = parseMeta.alphaType;
    commas != null ? commas : commas = parseMeta.commas;
  }
  if (formatId) {
    format = (_a2 = colorWithMeta.space.getFormat(format)) != null ? _a2 : ColorSpace.findFormat(formatId);
  }
  if (!format) {
    format = (_b2 = colorWithMeta.space.getFormat("default")) != null ? _b2 : ColorSpace.DEFAULT_FORMAT;
    formatId = format.name;
  }
  if (format && format.space && format.space !== colorWithMeta.space) {
    colorWithMeta = to(colorWithMeta, format.space);
  }
  let coords = colorWithMeta.coords.slice();
  inGamut$1 || (inGamut$1 = format.toGamut);
  if (inGamut$1 && !inGamut(colorWithMeta)) {
    coords = toGamut(clone(colorWithMeta), inGamut$1 === true ? void 0 : inGamut$1).coords;
  }
  if (format.type === "custom") {
    if (format.serialize) {
      ret = format.serialize(coords, colorWithMeta.alpha, options);
    } else {
      throw new TypeError(
        `format ${formatId} can only be used to parse colors, not for serialization`
      );
    }
  } else {
    let name = format.name || "color";
    let args = format.serializeCoords(coords, precision, coordFormat);
    if (name === "color") {
      let cssId = format.id || ((_c2 = format.ids) == null ? void 0 : _c2[0]) || colorWithMeta.space.cssId || colorWithMeta.space.id;
      args.unshift(cssId);
    }
    let alpha = colorWithMeta.alpha;
    if (alphaFormat !== void 0 && !(typeof alphaFormat === "object")) {
      alphaFormat = typeof alphaFormat === "string" ? { type: alphaFormat } : { include: alphaFormat };
    }
    let alphaType = (_d2 = alphaFormat == null ? void 0 : alphaFormat.type) != null ? _d2 : "<number>";
    let serializeAlpha = (alphaFormat == null ? void 0 : alphaFormat.include) === true || format.alpha === true || (alphaFormat == null ? void 0 : alphaFormat.include) !== false && format.alpha !== false && alpha < 1;
    let strAlpha = "";
    commas != null ? commas : commas = format.commas;
    if (serializeAlpha) {
      if (precision !== null) {
        let unit;
        if (alphaType === "<percentage>") {
          unit = "%";
          alpha *= 100;
        }
        alpha = serializeNumber(alpha, { precision, unit });
      }
      strAlpha = `${commas ? "," : " /"} ${alpha}`;
    }
    ret = `${name}(${args.join(commas ? ", " : " ")}${strAlpha})`;
  }
  return ret;
}
const toXYZ_M$4 = [
  [0.6369580483012914, 0.14461690358620832, 0.1688809751641721],
  [0.2627002120112671, 0.6779980715188708, 0.05930171646986196],
  [0, 0.028072693049087428, 1.060985057710791]
];
const fromXYZ_M$4 = [
  [1.716651187971268, -0.355670783776392, -0.25336628137366],
  [-0.666684351832489, 1.616481236634939, 0.0157685458139111],
  [0.017639857445311, -0.042770613257809, 0.942103121235474]
];
const REC_2020_Linear = new RGBColorSpace({
  id: "rec2020-linear",
  cssId: "--rec2020-linear",
  name: "Linear REC.2020",
  white: "D65",
  toXYZ_M: toXYZ_M$4,
  fromXYZ_M: fromXYZ_M$4
});
const REC2020 = new RGBColorSpace({
  id: "rec2020",
  name: "REC.2020",
  base: REC_2020_Linear,
  //  Reference electro-optical transfer function from Rec. ITU-R BT.1886 Annex 1
  //  with b (black lift) = 0 and a (user gain) = 1
  //  defined over the extended range, not clamped
  toBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      return sign * Math.pow(abs, 2.4);
    });
  },
  fromBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      return sign * Math.pow(abs, 1 / 2.4);
    });
  }
});
const toXYZ_M$3 = [
  [0.4865709486482162, 0.26566769316909306, 0.1982172852343625],
  [0.2289745640697488, 0.6917385218365064, 0.079286914093745],
  [0, 0.04511338185890264, 1.043944368900976]
];
const fromXYZ_M$3 = [
  [2.493496911941425, -0.9313836179191239, -0.40271078445071684],
  [-0.8294889695615747, 1.7626640603183463, 0.023624685841943577],
  [0.03584583024378447, -0.07617238926804182, 0.9568845240076872]
];
const P3Linear = new RGBColorSpace({
  id: "p3-linear",
  cssId: "display-p3-linear",
  name: "Linear P3",
  white: "D65",
  toXYZ_M: toXYZ_M$3,
  fromXYZ_M: fromXYZ_M$3
});
const toXYZ_M$2 = [
  [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
  [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
  [0.01933081871559182, 0.11919477979462598, 0.9505321522496607]
];
const fromXYZ_M$2 = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786]
];
const sRGBLinear = new RGBColorSpace({
  id: "srgb-linear",
  name: "Linear sRGB",
  white: "D65",
  toXYZ_M: toXYZ_M$2,
  fromXYZ_M: fromXYZ_M$2
});
const KEYWORDS = {
  aliceblue: [240 / 255, 248 / 255, 1],
  antiquewhite: [250 / 255, 235 / 255, 215 / 255],
  aqua: [0, 1, 1],
  aquamarine: [127 / 255, 1, 212 / 255],
  azure: [240 / 255, 1, 1],
  beige: [245 / 255, 245 / 255, 220 / 255],
  bisque: [1, 228 / 255, 196 / 255],
  black: [0, 0, 0],
  blanchedalmond: [1, 235 / 255, 205 / 255],
  blue: [0, 0, 1],
  blueviolet: [138 / 255, 43 / 255, 226 / 255],
  brown: [165 / 255, 42 / 255, 42 / 255],
  burlywood: [222 / 255, 184 / 255, 135 / 255],
  cadetblue: [95 / 255, 158 / 255, 160 / 255],
  chartreuse: [127 / 255, 1, 0],
  chocolate: [210 / 255, 105 / 255, 30 / 255],
  coral: [1, 127 / 255, 80 / 255],
  cornflowerblue: [100 / 255, 149 / 255, 237 / 255],
  cornsilk: [1, 248 / 255, 220 / 255],
  crimson: [220 / 255, 20 / 255, 60 / 255],
  cyan: [0, 1, 1],
  darkblue: [0, 0, 139 / 255],
  darkcyan: [0, 139 / 255, 139 / 255],
  darkgoldenrod: [184 / 255, 134 / 255, 11 / 255],
  darkgray: [169 / 255, 169 / 255, 169 / 255],
  darkgreen: [0, 100 / 255, 0],
  darkgrey: [169 / 255, 169 / 255, 169 / 255],
  darkkhaki: [189 / 255, 183 / 255, 107 / 255],
  darkmagenta: [139 / 255, 0, 139 / 255],
  darkolivegreen: [85 / 255, 107 / 255, 47 / 255],
  darkorange: [1, 140 / 255, 0],
  darkorchid: [153 / 255, 50 / 255, 204 / 255],
  darkred: [139 / 255, 0, 0],
  darksalmon: [233 / 255, 150 / 255, 122 / 255],
  darkseagreen: [143 / 255, 188 / 255, 143 / 255],
  darkslateblue: [72 / 255, 61 / 255, 139 / 255],
  darkslategray: [47 / 255, 79 / 255, 79 / 255],
  darkslategrey: [47 / 255, 79 / 255, 79 / 255],
  darkturquoise: [0, 206 / 255, 209 / 255],
  darkviolet: [148 / 255, 0, 211 / 255],
  deeppink: [1, 20 / 255, 147 / 255],
  deepskyblue: [0, 191 / 255, 1],
  dimgray: [105 / 255, 105 / 255, 105 / 255],
  dimgrey: [105 / 255, 105 / 255, 105 / 255],
  dodgerblue: [30 / 255, 144 / 255, 1],
  firebrick: [178 / 255, 34 / 255, 34 / 255],
  floralwhite: [1, 250 / 255, 240 / 255],
  forestgreen: [34 / 255, 139 / 255, 34 / 255],
  fuchsia: [1, 0, 1],
  gainsboro: [220 / 255, 220 / 255, 220 / 255],
  ghostwhite: [248 / 255, 248 / 255, 1],
  gold: [1, 215 / 255, 0],
  goldenrod: [218 / 255, 165 / 255, 32 / 255],
  gray: [128 / 255, 128 / 255, 128 / 255],
  green: [0, 128 / 255, 0],
  greenyellow: [173 / 255, 1, 47 / 255],
  grey: [128 / 255, 128 / 255, 128 / 255],
  honeydew: [240 / 255, 1, 240 / 255],
  hotpink: [1, 105 / 255, 180 / 255],
  indianred: [205 / 255, 92 / 255, 92 / 255],
  indigo: [75 / 255, 0, 130 / 255],
  ivory: [1, 1, 240 / 255],
  khaki: [240 / 255, 230 / 255, 140 / 255],
  lavender: [230 / 255, 230 / 255, 250 / 255],
  lavenderblush: [1, 240 / 255, 245 / 255],
  lawngreen: [124 / 255, 252 / 255, 0],
  lemonchiffon: [1, 250 / 255, 205 / 255],
  lightblue: [173 / 255, 216 / 255, 230 / 255],
  lightcoral: [240 / 255, 128 / 255, 128 / 255],
  lightcyan: [224 / 255, 1, 1],
  lightgoldenrodyellow: [250 / 255, 250 / 255, 210 / 255],
  lightgray: [211 / 255, 211 / 255, 211 / 255],
  lightgreen: [144 / 255, 238 / 255, 144 / 255],
  lightgrey: [211 / 255, 211 / 255, 211 / 255],
  lightpink: [1, 182 / 255, 193 / 255],
  lightsalmon: [1, 160 / 255, 122 / 255],
  lightseagreen: [32 / 255, 178 / 255, 170 / 255],
  lightskyblue: [135 / 255, 206 / 255, 250 / 255],
  lightslategray: [119 / 255, 136 / 255, 153 / 255],
  lightslategrey: [119 / 255, 136 / 255, 153 / 255],
  lightsteelblue: [176 / 255, 196 / 255, 222 / 255],
  lightyellow: [1, 1, 224 / 255],
  lime: [0, 1, 0],
  limegreen: [50 / 255, 205 / 255, 50 / 255],
  linen: [250 / 255, 240 / 255, 230 / 255],
  magenta: [1, 0, 1],
  maroon: [128 / 255, 0, 0],
  mediumaquamarine: [102 / 255, 205 / 255, 170 / 255],
  mediumblue: [0, 0, 205 / 255],
  mediumorchid: [186 / 255, 85 / 255, 211 / 255],
  mediumpurple: [147 / 255, 112 / 255, 219 / 255],
  mediumseagreen: [60 / 255, 179 / 255, 113 / 255],
  mediumslateblue: [123 / 255, 104 / 255, 238 / 255],
  mediumspringgreen: [0, 250 / 255, 154 / 255],
  mediumturquoise: [72 / 255, 209 / 255, 204 / 255],
  mediumvioletred: [199 / 255, 21 / 255, 133 / 255],
  midnightblue: [25 / 255, 25 / 255, 112 / 255],
  mintcream: [245 / 255, 1, 250 / 255],
  mistyrose: [1, 228 / 255, 225 / 255],
  moccasin: [1, 228 / 255, 181 / 255],
  navajowhite: [1, 222 / 255, 173 / 255],
  navy: [0, 0, 128 / 255],
  oldlace: [253 / 255, 245 / 255, 230 / 255],
  olive: [128 / 255, 128 / 255, 0],
  olivedrab: [107 / 255, 142 / 255, 35 / 255],
  orange: [1, 165 / 255, 0],
  orangered: [1, 69 / 255, 0],
  orchid: [218 / 255, 112 / 255, 214 / 255],
  palegoldenrod: [238 / 255, 232 / 255, 170 / 255],
  palegreen: [152 / 255, 251 / 255, 152 / 255],
  paleturquoise: [175 / 255, 238 / 255, 238 / 255],
  palevioletred: [219 / 255, 112 / 255, 147 / 255],
  papayawhip: [1, 239 / 255, 213 / 255],
  peachpuff: [1, 218 / 255, 185 / 255],
  peru: [205 / 255, 133 / 255, 63 / 255],
  pink: [1, 192 / 255, 203 / 255],
  plum: [221 / 255, 160 / 255, 221 / 255],
  powderblue: [176 / 255, 224 / 255, 230 / 255],
  purple: [128 / 255, 0, 128 / 255],
  rebeccapurple: [102 / 255, 51 / 255, 153 / 255],
  red: [1, 0, 0],
  rosybrown: [188 / 255, 143 / 255, 143 / 255],
  royalblue: [65 / 255, 105 / 255, 225 / 255],
  saddlebrown: [139 / 255, 69 / 255, 19 / 255],
  salmon: [250 / 255, 128 / 255, 114 / 255],
  sandybrown: [244 / 255, 164 / 255, 96 / 255],
  seagreen: [46 / 255, 139 / 255, 87 / 255],
  seashell: [1, 245 / 255, 238 / 255],
  sienna: [160 / 255, 82 / 255, 45 / 255],
  silver: [192 / 255, 192 / 255, 192 / 255],
  skyblue: [135 / 255, 206 / 255, 235 / 255],
  slateblue: [106 / 255, 90 / 255, 205 / 255],
  slategray: [112 / 255, 128 / 255, 144 / 255],
  slategrey: [112 / 255, 128 / 255, 144 / 255],
  snow: [1, 250 / 255, 250 / 255],
  springgreen: [0, 1, 127 / 255],
  steelblue: [70 / 255, 130 / 255, 180 / 255],
  tan: [210 / 255, 180 / 255, 140 / 255],
  teal: [0, 128 / 255, 128 / 255],
  thistle: [216 / 255, 191 / 255, 216 / 255],
  tomato: [1, 99 / 255, 71 / 255],
  turquoise: [64 / 255, 224 / 255, 208 / 255],
  violet: [238 / 255, 130 / 255, 238 / 255],
  wheat: [245 / 255, 222 / 255, 179 / 255],
  white: [1, 1, 1],
  whitesmoke: [245 / 255, 245 / 255, 245 / 255],
  yellow: [1, 1, 0],
  yellowgreen: [154 / 255, 205 / 255, 50 / 255]
};
let coordGrammar = Array(3).fill("<percentage> | <number>[0, 255]");
let coordGrammarNumber = Array(3).fill("<number>[0, 255]");
const sRGB = new RGBColorSpace({
  id: "srgb",
  name: "sRGB",
  base: sRGBLinear,
  fromBase: (rgb) => {
    return rgb.map((val) => {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs > 31308e-7) {
        return sign * (1.055 * abs ** (1 / 2.4) - 0.055);
      }
      return 12.92 * val;
    });
  },
  toBase: (rgb) => {
    return rgb.map((val) => {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs <= 0.04045) {
        return val / 12.92;
      }
      return sign * ((abs + 0.055) / 1.055) ** 2.4;
    });
  },
  formats: {
    rgb: {
      coords: coordGrammar
    },
    rgb_number: {
      name: "rgb",
      commas: true,
      coords: coordGrammarNumber,
      alpha: false
    },
    color: {
      /* use defaults */
    },
    rgba: {
      coords: coordGrammar,
      commas: true,
      alpha: true
    },
    rgba_number: {
      name: "rgba",
      commas: true,
      coords: coordGrammarNumber
    },
    hex: {
      type: "custom",
      toGamut: true,
      test: (str) => /^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(str),
      parse(str) {
        if (str.length <= 5) {
          str = str.replace(/[a-f0-9]/gi, "$&$&");
        }
        let rgba = [];
        str.replace(/[a-f0-9]{2}/gi, (component) => {
          rgba.push(parseInt(component, 16) / 255);
        });
        return {
          spaceId: "srgb",
          coords: (
            /** @type {Coords} */
            rgba.slice(0, 3)
          ),
          alpha: (
            /** @type {number} */
            rgba.slice(3)[0]
          )
        };
      },
      serialize: (coords, alpha, {
        collapse = true,
        // collapse to 3-4 digit hex when possible?
        alpha: alphaFormat
      } = {}) => {
        if (alphaFormat !== false && alpha < 1 || alphaFormat === true) {
          coords.push(alpha);
        }
        coords = /** @type {[number, number, number]} */
        coords.map((c4) => Math.round(c4 * 255));
        let collapsible = collapse && coords.every((c4) => c4 % 17 === 0);
        let hex = coords.map((c4) => {
          if (collapsible) {
            return (c4 / 17).toString(16);
          }
          return c4.toString(16).padStart(2, "0");
        }).join("");
        return "#" + hex;
      }
    },
    keyword: {
      type: "custom",
      test: (str) => /^[a-z]+$/i.test(str),
      parse(str) {
        str = str.toLowerCase();
        let ret = { spaceId: "srgb", coords: null, alpha: 1 };
        if (str === "transparent") {
          ret.coords = KEYWORDS.black;
          ret.alpha = 0;
        } else {
          ret.coords = KEYWORDS[str];
        }
        if (ret.coords) {
          return ret;
        }
      }
    }
  }
});
const P3 = new RGBColorSpace({
  id: "p3",
  cssId: "display-p3",
  name: "P3",
  base: P3Linear,
  // Gamma encoding/decoding is the same as sRGB
  fromBase: sRGB.fromBase,
  toBase: sRGB.toBase
});
function getLuminance(color) {
  return get(color, [xyz_d65, "y"]);
}
function contrastWCAG21(color1, color2) {
  color1 = getColor(color1);
  color2 = getColor(color2);
  let Y1 = Math.max(getLuminance(color1), 0);
  let Y2 = Math.max(getLuminance(color2), 0);
  if (Y2 > Y1) {
    [Y1, Y2] = [Y2, Y1];
  }
  return (Y1 + 0.05) / (Y2 + 0.05);
}
const normBG = 0.56;
const normTXT = 0.57;
const revTXT = 0.62;
const revBG = 0.65;
const blkThrs = 0.022;
const blkClmp = 1.414;
const loClip = 0.1;
const deltaYmin = 5e-4;
const scaleBoW = 1.14;
const loBoWoffset = 0.027;
const scaleWoB = 1.14;
function fclamp(Y) {
  if (Y >= blkThrs) {
    return Y;
  }
  return Y + (blkThrs - Y) ** blkClmp;
}
function linearize(val) {
  let sign = val < 0 ? -1 : 1;
  let abs = Math.abs(val);
  return sign * Math.pow(abs, 2.4);
}
function contrastAPCA(background, foreground) {
  foreground = getColor(foreground);
  background = getColor(background);
  let S;
  let C;
  let Sapc;
  let R, G, B;
  foreground = to(foreground, "srgb");
  [R, G, B] = foreground.coords.map((c4) => {
    return isNone(c4) ? 0 : c4;
  });
  let lumTxt = linearize(R) * 0.2126729 + linearize(G) * 0.7151522 + linearize(B) * 0.072175;
  background = to(background, "srgb");
  [R, G, B] = background.coords.map((c4) => {
    return isNone(c4) ? 0 : c4;
  });
  let lumBg = linearize(R) * 0.2126729 + linearize(G) * 0.7151522 + linearize(B) * 0.072175;
  let Ytxt = fclamp(lumTxt);
  let Ybg = fclamp(lumBg);
  let BoW = Ybg > Ytxt;
  if (Math.abs(Ybg - Ytxt) < deltaYmin) {
    C = 0;
  } else {
    if (BoW) {
      S = Ybg ** normBG - Ytxt ** normTXT;
      C = S * scaleBoW;
    } else {
      S = Ybg ** revBG - Ytxt ** revTXT;
      C = S * scaleWoB;
    }
  }
  if (Math.abs(C) < loClip) {
    Sapc = 0;
  } else if (C > 0) {
    Sapc = C - loBoWoffset;
  } else {
    Sapc = C + loBoWoffset;
  }
  return Sapc * 100;
}
function contrastMichelson(color1, color2) {
  color1 = getColor(color1);
  color2 = getColor(color2);
  let Y1 = Math.max(getLuminance(color1), 0);
  let Y2 = Math.max(getLuminance(color2), 0);
  if (Y2 > Y1) {
    [Y1, Y2] = [Y2, Y1];
  }
  let denom = Y1 + Y2;
  return denom === 0 ? 0 : (Y1 - Y2) / denom;
}
const max = 5e4;
function contrastWeber(color1, color2) {
  color1 = getColor(color1);
  color2 = getColor(color2);
  let Y1 = Math.max(getLuminance(color1), 0);
  let Y2 = Math.max(getLuminance(color2), 0);
  if (Y2 > Y1) {
    [Y1, Y2] = [Y2, Y1];
  }
  return Y2 === 0 ? max : (Y1 - Y2) / Y2;
}
function contrastLstar(color1, color2) {
  color1 = getColor(color1);
  color2 = getColor(color2);
  let L1 = get(color1, [lab, "l"]);
  let L2 = get(color2, [lab, "l"]);
  return Math.abs(L1 - L2);
}
const ε = 216 / 24389;
const ε3 = 24 / 116;
const κ = 24389 / 27;
let white = WHITES.D65;
const lab_d65 = new ColorSpace({
  id: "lab-d65",
  name: "Lab D65",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    a: {
      refRange: [-125, 125]
    },
    b: {
      refRange: [-125, 125]
    }
  },
  // Assuming XYZ is relative to D65, convert to CIE Lab
  // from CIE standard, which now defines these as a rational fraction
  white,
  base: xyz_d65,
  // Convert D65-adapted XYZ to Lab
  //  CIE 15.3:2004 section 8.2.1.1
  fromBase(XYZ) {
    let xyz = XYZ.map((value, i2) => value / white[i2]);
    let f2 = xyz.map((value) => value > ε ? Math.cbrt(value) : (κ * value + 16) / 116);
    return [
      116 * f2[1] - 16,
      // L
      500 * (f2[0] - f2[1]),
      // a
      200 * (f2[1] - f2[2])
      // b
    ];
  },
  // Convert Lab to D65-adapted XYZ
  // Same result as CIE 15.3:2004 Appendix D although the derivation is different
  // http://www.brucelindbloom.com/index.html?Eqn_RGB_XYZ_Matrix.html
  toBase(Lab) {
    let f2 = [];
    f2[1] = (Lab[0] + 16) / 116;
    f2[0] = Lab[1] / 500 + f2[1];
    f2[2] = f2[1] - Lab[2] / 200;
    let xyz = [
      f2[0] > ε3 ? Math.pow(f2[0], 3) : (116 * f2[0] - 16) / κ,
      Lab[0] > 8 ? Math.pow((Lab[0] + 16) / 116, 3) : Lab[0] / κ,
      f2[2] > ε3 ? Math.pow(f2[2], 3) : (116 * f2[2] - 16) / κ
    ];
    return xyz.map((value, i2) => value * white[i2]);
  },
  formats: {
    "lab-d65": {
      coords: [
        "<number> | <percentage>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
const phi = Math.pow(5, 0.5) * 0.5 + 0.5;
function contrastDeltaPhi(color1, color2) {
  color1 = getColor(color1);
  color2 = getColor(color2);
  let Lstr1 = get(color1, [lab_d65, "l"]);
  let Lstr2 = get(color2, [lab_d65, "l"]);
  let deltaPhiStar = Math.abs(Math.pow(Lstr1, phi) - Math.pow(Lstr2, phi));
  let contrast2 = Math.pow(deltaPhiStar, 1 / phi) * Math.SQRT2 - 40;
  return contrast2 < 7.5 ? 0 : contrast2;
}
const contrastAlgorithms = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  contrastAPCA,
  contrastDeltaPhi,
  contrastLstar,
  contrastMichelson,
  contrastWCAG21,
  contrastWeber
}, Symbol.toStringTag, { value: "Module" }));
function contrast(background, foreground, o2) {
  if (isString(o2)) {
    o2 = { algorithm: o2 };
  }
  let { algorithm, ...rest } = o2 || {};
  if (!algorithm) {
    let algorithms = Object.keys(contrastAlgorithms).map((a2) => a2.replace(/^contrast/, "")).join(", ");
    throw new TypeError(
      `contrast() function needs a contrast algorithm. Please specify one of: ${algorithms}`
    );
  }
  background = getColor(background);
  foreground = getColor(foreground);
  for (let a2 in contrastAlgorithms) {
    if ("contrast" + algorithm.toLowerCase() === a2.toLowerCase()) {
      return contrastAlgorithms[a2](background, foreground, rest);
    }
  }
  throw new TypeError(`Unknown contrast algorithm: ${algorithm}`);
}
const hsl = new ColorSpace({
  id: "hsl",
  name: "HSL",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    l: {
      range: [0, 100],
      name: "Lightness"
    }
  },
  base: sRGB,
  // Adapted from https://drafts.csswg.org/css-color-4/better-rgbToHsl.js
  fromBase: (rgb) => {
    let max2 = Math.max(...rgb);
    let min = Math.min(...rgb);
    let [r2, g2, b2] = rgb;
    let [h2, s2, l2] = [null, 0, (min + max2) / 2];
    let d2 = max2 - min;
    if (d2 !== 0) {
      s2 = l2 === 0 || l2 === 1 ? 0 : (max2 - l2) / Math.min(l2, 1 - l2);
      switch (max2) {
        case r2:
          h2 = (g2 - b2) / d2 + (g2 < b2 ? 6 : 0);
          break;
        case g2:
          h2 = (b2 - r2) / d2 + 2;
          break;
        case b2:
          h2 = (r2 - g2) / d2 + 4;
      }
      h2 = h2 * 60;
    }
    if (s2 < 0) {
      h2 += 180;
      s2 = Math.abs(s2);
    }
    if (h2 >= 360) {
      h2 -= 360;
    }
    return [h2, s2 * 100, l2 * 100];
  },
  // Adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative
  toBase: (hsl2) => {
    let [h2, s2, l2] = hsl2;
    h2 = h2 % 360;
    if (h2 < 0) {
      h2 += 360;
    }
    s2 /= 100;
    l2 /= 100;
    function f2(n2) {
      let k = (n2 + h2 / 30) % 12;
      let a2 = s2 * Math.min(l2, 1 - l2);
      return l2 - a2 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    }
    return [f2(0), f2(8), f2(4)];
  },
  formats: {
    hsl: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    },
    hsla: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"],
      commas: true,
      alpha: true
    }
  }
});
const HSV = new ColorSpace({
  id: "hsv",
  name: "HSV",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    v: {
      range: [0, 100],
      name: "Value"
    }
  },
  base: sRGB,
  // https://en.wikipedia.org/wiki/HSL_and_HSV#Formal_derivation
  fromBase(rgb) {
    let max2 = Math.max(...rgb);
    let min = Math.min(...rgb);
    let [r2, g2, b2] = rgb;
    let [h2, s2, v2] = [null, 0, max2];
    let d2 = max2 - min;
    if (d2 !== 0) {
      switch (max2) {
        case r2:
          h2 = (g2 - b2) / d2 + (g2 < b2 ? 6 : 0);
          break;
        case g2:
          h2 = (b2 - r2) / d2 + 2;
          break;
        case b2:
          h2 = (r2 - g2) / d2 + 4;
      }
      h2 = h2 * 60;
    }
    if (v2) {
      s2 = d2 / v2;
    }
    if (h2 >= 360) {
      h2 -= 360;
    }
    return [h2, s2 * 100, v2 * 100];
  },
  // Adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative
  toBase(hsv) {
    let [h2, s2, v2] = hsv;
    h2 = h2 % 360;
    if (h2 < 0) {
      h2 += 360;
    }
    s2 /= 100;
    v2 /= 100;
    function f2(n2) {
      let k = (n2 + h2 / 60) % 6;
      return v2 - v2 * s2 * Math.max(0, Math.min(k, 4 - k, 1));
    }
    return [f2(5), f2(3), f2(1)];
  },
  formats: {
    color: {
      id: "--hsv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});
const hwb = new ColorSpace({
  id: "hwb",
  name: "HWB",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    w: {
      range: [0, 100],
      name: "Whiteness"
    },
    b: {
      range: [0, 100],
      name: "Blackness"
    }
  },
  base: HSV,
  fromBase(hsv) {
    let [h2, s2, v2] = hsv;
    return [h2, v2 * (100 - s2) / 100, 100 - v2];
  },
  toBase(hwb2) {
    let [h2, w2, b2] = hwb2;
    w2 /= 100;
    b2 /= 100;
    let sum = w2 + b2;
    if (sum >= 1) {
      let gray = w2 / sum;
      return [h2, 0, gray * 100];
    }
    let v2 = 1 - b2;
    let s2 = v2 === 0 ? 0 : 1 - w2 / v2;
    return [h2, s2 * 100, v2 * 100];
  },
  formats: {
    hwb: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});
const toXYZ_M$1 = [
  [0.5766690429101305, 0.1855582379065463, 0.1882286462349947],
  [0.29734497525053605, 0.6273635662554661, 0.07529145849399788],
  [0.02703136138641234, 0.07068885253582723, 0.9913375368376388]
];
const fromXYZ_M$1 = [
  [2.0415879038107465, -0.5650069742788596, -0.34473135077832956],
  [-0.9692436362808795, 1.8759675015077202, 0.04155505740717557],
  [0.013444280632031142, -0.11836239223101838, 1.0151749943912054]
];
const A98Linear = new RGBColorSpace({
  id: "a98rgb-linear",
  cssId: "--a98-rgb-linear",
  name: "Linear Adobe® 98 RGB compatible",
  white: "D65",
  toXYZ_M: toXYZ_M$1,
  fromXYZ_M: fromXYZ_M$1
});
const a98rgb = new RGBColorSpace({
  id: "a98rgb",
  cssId: "a98-rgb",
  name: "Adobe® 98 RGB compatible",
  base: A98Linear,
  toBase: (RGB) => RGB.map((val) => Math.pow(Math.abs(val), 563 / 256) * Math.sign(val)),
  fromBase: (RGB) => RGB.map((val) => Math.pow(Math.abs(val), 256 / 563) * Math.sign(val))
});
const toXYZ_M = [
  [0.7977666449006423, 0.13518129740053308, 0.0313477341283922],
  [0.2880748288194013, 0.711835234241873, 8993693872564e-17],
  [0, 0, 0.8251046025104602]
];
const fromXYZ_M = [
  [1.3457868816471583, -0.25557208737979464, -0.05110186497554526],
  [-0.5446307051249019, 1.5082477428451468, 0.02052744743642139],
  [0, 0, 1.2119675456389452]
];
const ProPhotoLinear = new RGBColorSpace({
  id: "prophoto-linear",
  cssId: "--prophoto-rgb-linear",
  name: "Linear ProPhoto",
  white: "D50",
  base: XYZ_D50,
  toXYZ_M,
  fromXYZ_M
});
const Et = 1 / 512;
const Et2 = 16 / 512;
const prophoto = new RGBColorSpace({
  id: "prophoto",
  cssId: "prophoto-rgb",
  name: "ProPhoto",
  base: ProPhotoLinear,
  toBase(RGB) {
    return RGB.map((v2) => {
      let sign = v2 < 0 ? -1 : 1;
      let abs = v2 * sign;
      if (abs < Et2) {
        return v2 / 16;
      }
      return sign * abs ** 1.8;
    });
  },
  fromBase(RGB) {
    return RGB.map((v2) => {
      let sign = v2 < 0 ? -1 : 1;
      let abs = v2 * sign;
      if (abs >= Et) {
        return sign * abs ** (1 / 1.8);
      }
      return 16 * v2;
    });
  }
});
const OKLCH = new ColorSpace({
  id: "oklch",
  name: "OkLCh",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    c: {
      refRange: [0, 0.4],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  white: "D65",
  base: Oklab,
  fromBase: lch.fromBase,
  toBase: lch.toBase,
  formats: {
    oklch: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});
const tau = 2 * Math.PI;
const toSRGBLinear = [
  [4.076741636075958, -3.307711539258063, 0.2309699031821043],
  [-1.2684379732850315, 2.609757349287688, -0.341319376002657],
  [-0.0041960761386756, -0.7034186179359362, 1.7076146940746117]
];
const RGBCoeff = [
  // Red
  [
    // Limit
    [-1.8817031, -0.80936501],
    // `Kn` coefficients
    [1.19086277, 1.76576728, 0.59662641, 0.75515197, 0.56771245]
  ],
  // Green
  [
    // Limit
    [1.8144408, -1.19445267],
    // `Kn` coefficients
    [0.73956515, -0.45954404, 0.08285427, 0.12541073, -0.14503204]
  ],
  // Blue
  [
    // Limit
    [0.13110758, 1.81333971],
    // `Kn` coefficients
    [1.35733652, -915799e-8, -1.1513021, -0.50559606, 692167e-8]
  ]
];
const floatMax = Number.MAX_VALUE;
const K1 = 0.206;
const K2 = 0.03;
const K3 = (1 + K1) / (1 + K2);
function vdot(a2, b2) {
  let l2 = a2.length;
  if (l2 !== b2.length) {
    throw new Error(`Vectors of size ${l2} and ${b2.length} are not aligned`);
  }
  let s2 = 0;
  a2.forEach((c4, i2) => {
    s2 += c4 * b2[i2];
  });
  return s2;
}
function toe(x) {
  return 0.5 * (K3 * x - K1 + Math.sqrt((K3 * x - K1) * (K3 * x - K1) + 4 * K2 * K3 * x));
}
function toeInv(x) {
  return (x ** 2 + K1 * x) / (K3 * (x + K2));
}
function toSt(cusp) {
  let [l2, c4] = cusp;
  return [c4 / l2, c4 / (1 - l2)];
}
function getStMid(a2, b2) {
  let s2 = 0.11516993 + 1 / (7.4477897 + 4.1590124 * b2 + a2 * (-2.19557347 + 1.75198401 * b2 + a2 * (-2.13704948 - 10.02301043 * b2 + a2 * (-4.24894561 + 5.38770819 * b2 + 4.69891013 * a2))));
  let t2 = 0.11239642 + 1 / (1.6132032 - 0.68124379 * b2 + a2 * (0.40370612 + 0.90148123 * b2 + a2 * (-0.27087943 + 0.6122399 * b2 + a2 * (299215e-8 - 0.45399568 * b2 - 0.14661872 * a2))));
  return [s2, t2];
}
function oklabToLinearRGB(lab2, lmsToRgb) {
  let lms = multiply_v3_m3x3(lab2, LabtoLMS_M);
  lms[0] = lms[0] ** 3;
  lms[1] = lms[1] ** 3;
  lms[2] = lms[2] ** 3;
  return multiply_v3_m3x3(lms, lmsToRgb, lms);
}
function findCusp(a2, b2, lmsToRgb, okCoeff) {
  let sCusp = computeMaxSaturation(a2, b2, lmsToRgb, okCoeff);
  let rgb = oklabToLinearRGB([1, sCusp * a2, sCusp * b2], lmsToRgb);
  let lCusp = spow(1 / Math.max(...rgb), 1 / 3);
  let cCusp = lCusp * sCusp;
  return [lCusp, cCusp];
}
function findGamutIntersection(a2, b2, l1, c12, l0, lmsToRgb, okCoeff, cusp) {
  let t2;
  if (cusp === void 0) {
    cusp = findCusp(a2, b2, lmsToRgb, okCoeff);
  }
  if ((l1 - l0) * cusp[1] - (cusp[0] - l0) * c12 <= 0) {
    t2 = cusp[1] * l0 / (c12 * cusp[0] + cusp[1] * (l0 - l1));
  } else {
    t2 = cusp[1] * (l0 - 1) / (c12 * (cusp[0] - 1) + cusp[1] * (l0 - l1));
    let dl = l1 - l0;
    let dc = c12;
    let kl = vdot(LabtoLMS_M[0].slice(1), [a2, b2]);
    let km = vdot(LabtoLMS_M[1].slice(1), [a2, b2]);
    let ks = vdot(LabtoLMS_M[2].slice(1), [a2, b2]);
    let ldt_ = dl + dc * kl;
    let mdt_ = dl + dc * km;
    let sdt_ = dl + dc * ks;
    let L = l0 * (1 - t2) + t2 * l1;
    let C = t2 * c12;
    let l_ = L + C * kl;
    let m_ = L + C * km;
    let s_ = L + C * ks;
    let l2 = l_ ** 3;
    let m = m_ ** 3;
    let s2 = s_ ** 3;
    let ldt = 3 * ldt_ * l_ ** 2;
    let mdt = 3 * mdt_ * m_ ** 2;
    let sdt = 3 * sdt_ * s_ ** 2;
    let ldt2 = 6 * ldt_ ** 2 * l_;
    let mdt2 = 6 * mdt_ ** 2 * m_;
    let sdt2 = 6 * sdt_ ** 2 * s_;
    let r_ = vdot(lmsToRgb[0], [l2, m, s2]) - 1;
    let r1 = vdot(lmsToRgb[0], [ldt, mdt, sdt]);
    let r2 = vdot(lmsToRgb[0], [ldt2, mdt2, sdt2]);
    let ur = r1 / (r1 * r1 - 0.5 * r_ * r2);
    let tr = -r_ * ur;
    let g_ = vdot(lmsToRgb[1], [l2, m, s2]) - 1;
    let g1 = vdot(lmsToRgb[1], [ldt, mdt, sdt]);
    let g2 = vdot(lmsToRgb[1], [ldt2, mdt2, sdt2]);
    let ug = g1 / (g1 * g1 - 0.5 * g_ * g2);
    let tg = -g_ * ug;
    let b_ = vdot(lmsToRgb[2], [l2, m, s2]) - 1;
    let b1 = vdot(lmsToRgb[2], [ldt, mdt, sdt]);
    let b22 = vdot(lmsToRgb[2], [ldt2, mdt2, sdt2]);
    let ub = b1 / (b1 * b1 - 0.5 * b_ * b22);
    let tb = -b_ * ub;
    tr = ur >= 0 ? tr : floatMax;
    tg = ug >= 0 ? tg : floatMax;
    tb = ub >= 0 ? tb : floatMax;
    t2 += Math.min(tr, Math.min(tg, tb));
  }
  return t2;
}
function getCs(lab2, lmsToRgb, okCoeff) {
  let [l2, a2, b2] = lab2;
  let cusp = findCusp(a2, b2, lmsToRgb, okCoeff);
  let cMax = findGamutIntersection(a2, b2, l2, 1, l2, lmsToRgb, okCoeff, cusp);
  let stMax = toSt(cusp);
  let k = cMax / Math.min(l2 * stMax[0], (1 - l2) * stMax[1]);
  let stMid = getStMid(a2, b2);
  let ca = l2 * stMid[0];
  let cb = (1 - l2) * stMid[1];
  let cMid = 0.9 * k * Math.sqrt(Math.sqrt(1 / (1 / ca ** 4 + 1 / cb ** 4)));
  ca = l2 * 0.4;
  cb = (1 - l2) * 0.8;
  let c0 = Math.sqrt(1 / (1 / ca ** 2 + 1 / cb ** 2));
  return [c0, cMid, cMax];
}
function computeMaxSaturation(a2, b2, lmsToRgb, okCoeff) {
  let k0, k1, k2, k3, k4, wl, wm, ws;
  if (vdot(okCoeff[0][0], [a2, b2]) > 1) {
    [k0, k1, k2, k3, k4] = okCoeff[0][1];
    [wl, wm, ws] = lmsToRgb[0];
  } else if (vdot(okCoeff[1][0], [a2, b2]) > 1) {
    [k0, k1, k2, k3, k4] = okCoeff[1][1];
    [wl, wm, ws] = lmsToRgb[1];
  } else {
    [k0, k1, k2, k3, k4] = okCoeff[2][1];
    [wl, wm, ws] = lmsToRgb[2];
  }
  let sat = k0 + k1 * a2 + k2 * b2 + k3 * a2 ** 2 + k4 * a2 * b2;
  let kl = vdot(LabtoLMS_M[0].slice(1), [a2, b2]);
  let km = vdot(LabtoLMS_M[1].slice(1), [a2, b2]);
  let ks = vdot(LabtoLMS_M[2].slice(1), [a2, b2]);
  let l_ = 1 + sat * kl;
  let m_ = 1 + sat * km;
  let s_ = 1 + sat * ks;
  let l2 = l_ ** 3;
  let m = m_ ** 3;
  let s2 = s_ ** 3;
  let lds = 3 * kl * l_ ** 2;
  let mds = 3 * km * m_ ** 2;
  let sds = 3 * ks * s_ ** 2;
  let lds2 = 6 * kl ** 2 * l_;
  let mds2 = 6 * km ** 2 * m_;
  let sds2 = 6 * ks ** 2 * s_;
  let f2 = wl * l2 + wm * m + ws * s2;
  let f1 = wl * lds + wm * mds + ws * sds;
  let f22 = wl * lds2 + wm * mds2 + ws * sds2;
  sat = sat - f2 * f1 / (f1 ** 2 - 0.5 * f2 * f22);
  return sat;
}
function okhslToOklab(hsl2, lmsToRgb, okCoeff) {
  let [h2, s2, l2] = hsl2;
  let L = toeInv(l2);
  let a2 = null;
  let b2 = null;
  h2 = constrain(h2) / 360;
  if (L !== 0 && L !== 1 && s2 !== 0) {
    let a_ = Math.cos(tau * h2);
    let b_ = Math.sin(tau * h2);
    let [c0, cMid, cMax] = getCs([L, a_, b_], lmsToRgb, okCoeff);
    let mid = 0.8;
    let midInv = 1.25;
    let t2, k0, k1, k2;
    if (s2 < mid) {
      t2 = midInv * s2;
      k0 = 0;
      k1 = mid * c0;
      k2 = 1 - k1 / cMid;
    } else {
      t2 = 5 * (s2 - 0.8);
      k0 = cMid;
      k1 = 0.2 * cMid ** 2 * 1.25 ** 2 / c0;
      k2 = 1 - k1 / (cMax - cMid);
    }
    let c4 = k0 + t2 * k1 / (1 - k2 * t2);
    a2 = c4 * a_;
    b2 = c4 * b_;
  }
  return [L, a2, b2];
}
function oklabToOkhsl(lab2, lmsToRgb, okCoeff) {
  let εL = 1e-7;
  let εS = 1e-4;
  let L = lab2[0];
  let s2 = 0;
  let l2 = toe(L);
  let c4 = Math.sqrt(lab2[1] ** 2 + lab2[2] ** 2);
  let h2 = 0.5 + Math.atan2(-lab2[2], -lab2[1]) / tau;
  if (l2 !== 0 && l2 !== 1 && c4 !== 0) {
    let a_ = lab2[1] / c4;
    let b_ = lab2[2] / c4;
    let [c0, cMid, cMax] = getCs([L, a_, b_], lmsToRgb, okCoeff);
    let mid = 0.8;
    let midInv = 1.25;
    let k0, k1, k2, t2;
    if (c4 < cMid) {
      k1 = mid * c0;
      k2 = 1 - k1 / cMid;
      t2 = c4 / (k1 + k2 * c4);
      s2 = t2 * mid;
    } else {
      k0 = cMid;
      k1 = 0.2 * cMid ** 2 * midInv ** 2 / c0;
      k2 = 1 - k1 / (cMax - cMid);
      t2 = (c4 - k0) / (k1 + k2 * (c4 - k0));
      s2 = mid + 0.2 * t2;
    }
  }
  const achromatic = Math.abs(s2) < εS;
  if (achromatic || l2 === 0 || Math.abs(1 - l2) < εL) {
    h2 = null;
    if (!achromatic) {
      s2 = 0;
    }
  } else {
    h2 = constrain(h2 * 360);
  }
  return [h2, s2, l2];
}
new ColorSpace({
  id: "okhsl",
  name: "Okhsl",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 1],
      name: "Saturation"
    },
    l: {
      range: [0, 1],
      name: "Lightness"
    }
  },
  base: Oklab,
  gamutSpace: "self",
  // Convert Oklab to Okhsl
  fromBase(lab2) {
    return oklabToOkhsl(lab2, toSRGBLinear, RGBCoeff);
  },
  // Convert Okhsl to Oklab
  toBase(hsl2) {
    return okhslToOklab(hsl2, toSRGBLinear, RGBCoeff);
  },
  formats: {
    color: {
      id: "--okhsl",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});
function okhsvToOklab(hsv, lmsToRgb, okCoeff) {
  let [h2, s2, v2] = hsv;
  h2 = constrain(h2) / 360;
  let l2 = toeInv(v2);
  let a2 = null;
  let b2 = null;
  if (l2 !== 0 && s2 !== 0) {
    let a_ = Math.cos(tau * h2);
    let b_ = Math.sin(tau * h2);
    let cusp = findCusp(a_, b_, lmsToRgb, okCoeff);
    let [sMax, tMax] = toSt(cusp);
    let s0 = 0.5;
    let k = 1 - s0 / sMax;
    let lv = 1 - s2 * s0 / (s0 + tMax - tMax * k * s2);
    let cv = s2 * tMax * s0 / (s0 + tMax - tMax * k * s2);
    l2 = v2 * lv;
    let c4 = v2 * cv;
    let lvt = toeInv(lv);
    let cvt = cv * lvt / lv;
    let lNew = toeInv(l2);
    c4 = c4 * lNew / l2;
    l2 = lNew;
    let [rs, gs, bs] = oklabToLinearRGB([lvt, a_ * cvt, b_ * cvt], lmsToRgb);
    let scaleL = spow(1 / Math.max(Math.max(rs, gs), Math.max(bs, 0)), 1 / 3);
    l2 = l2 * scaleL;
    c4 = c4 * scaleL;
    a2 = c4 * a_;
    b2 = c4 * b_;
  }
  return [l2, a2, b2];
}
function oklabToOkhsv(lab2, lmsToRgb, okCoeff) {
  let ε2 = 1e-4;
  let l2 = lab2[0];
  let s2 = 0;
  let v2 = toe(l2);
  let c4 = Math.sqrt(lab2[1] ** 2 + lab2[2] ** 2);
  let h2 = 0.5 + Math.atan2(-lab2[2], -lab2[1]) / tau;
  if (l2 !== 0 && l2 !== 1 && c4 !== 0) {
    let a_ = lab2[1] / c4;
    let b_ = lab2[2] / c4;
    let cusp = findCusp(a_, b_, lmsToRgb, okCoeff);
    let [sMax, tMax] = toSt(cusp);
    let s0 = 0.5;
    let k = 1 - s0 / sMax;
    let t2 = tMax / (c4 + l2 * tMax);
    let lv = t2 * l2;
    let cv = t2 * c4;
    let lvt = toeInv(lv);
    let cvt = cv * lvt / lv;
    let [rs, gs, bs] = oklabToLinearRGB([lvt, a_ * cvt, b_ * cvt], lmsToRgb);
    let scaleL = spow(1 / Math.max(Math.max(rs, gs), Math.max(bs, 0)), 1 / 3);
    l2 = l2 / scaleL;
    c4 = c4 / scaleL;
    c4 = c4 * toe(l2) / l2;
    l2 = toe(l2);
    v2 = l2 / lv;
    s2 = (s0 + tMax) * cv / (tMax * s0 + tMax * k * cv);
  }
  if (Math.abs(s2) < ε2 || v2 === 0) {
    h2 = null;
  } else {
    h2 = constrain(h2 * 360);
  }
  return [h2, s2, v2];
}
const okhsv = new ColorSpace({
  id: "okhsv",
  name: "Okhsv",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 1],
      name: "Saturation"
    },
    v: {
      range: [0, 1],
      name: "Value"
    }
  },
  base: Oklab,
  gamutSpace: "self",
  // Convert Oklab to Okhsl
  fromBase(lab2) {
    return oklabToOkhsv(lab2, toSRGBLinear, RGBCoeff);
  },
  // Convert Okhsl to Oklab
  toBase(hsl2) {
    return okhsvToOklab(hsl2, toSRGBLinear, RGBCoeff);
  },
  formats: {
    color: {
      id: "--okhsv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});
const COLOR_SPACES = [
  "hex",
  "srgb",
  "srgb-linear",
  "hsl",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "display-p3",
  "a98-rgb",
  "rec2020",
  "prophoto",
  "xyz",
  "xyz-d50",
  "xyz-d65"
];
ColorSpace.register(sRGB);
ColorSpace.register(sRGBLinear);
ColorSpace.register(hsl);
ColorSpace.register(hwb);
ColorSpace.register(lab);
ColorSpace.register(lch);
ColorSpace.register(Oklab);
ColorSpace.register(OKLCH);
ColorSpace.register(P3);
ColorSpace.register(a98rgb);
ColorSpace.register(prophoto);
ColorSpace.register(REC2020);
ColorSpace.register(xyz_d65);
ColorSpace.register(XYZ_D50);
ColorSpace.register(okhsv);
const clamp = (v2, min = -Infinity, max2 = Infinity) => v2 == null || Number.isNaN(v2) ? v2 : Math.max(min, Math.min(max2, v2));
function parseCSSColor(str) {
  const meta = {};
  const c4 = parse(str, { meta });
  const [x, y2, z] = c4.coords;
  const fmt = meta.formatId;
  let coords = [x, y2, z];
  if (c4.spaceId === "srgb" && (fmt === "rgb" || fmt === "rgba")) coords = [clamp(x, 0, 1), clamp(y2, 0, 1), clamp(z, 0, 1)];
  else if (c4.spaceId === "hsl") coords = [x, clamp(y2, 0, 100), clamp(z, 0, 100)];
  else if (c4.spaceId === "hwb") coords = [x, clamp(y2, 0), clamp(z, 0)];
  else if (c4.spaceId === "lab") coords = [clamp(x, 0, 100), y2, z];
  else if (c4.spaceId === "lch") coords = [clamp(x, 0, 100), clamp(y2, 0), z];
  else if (c4.spaceId === "oklab") coords = [clamp(x, 0, 1), y2, z];
  else if (c4.spaceId === "oklch") coords = [clamp(x, 0, 1), clamp(y2, 0), z];
  const alpha = c4.alpha === null || Number.isNaN(c4.alpha) ? 0 : clamp(c4.alpha, 0, 1);
  return { ...c4, coords, alpha };
}
function compositeOver(color, backdrop = "white") {
  const a2 = color.alpha === null || color.alpha === void 0 || Number.isNaN(color.alpha) ? 1 : clamp(color.alpha, 0, 1);
  if (a2 >= 1) return color;
  const bg = to(typeof backdrop === "string" ? parseCSSColor(backdrop) : backdrop, "srgb").coords;
  const fg = to({ ...color, alpha: 1 }, "srgb").coords;
  const coords = fg.map((v2, i2) => (Number.isNaN(v2) || v2 === null ? 0 : v2) * a2 + (bg[i2] || 0) * (1 - a2));
  return { spaceId: "srgb", coords, alpha: 1 };
}
function contrastRatios(c4, backdrop = "white") {
  var _a2, _b2;
  const color = compositeOver(parseCSSColor(c4), backdrop);
  try {
    return {
      white: (_a2 = contrast(color, "white", "WCAG21")) != null ? _a2 : contrastLstar(color, "white"),
      black: (_b2 = contrast(color, "black", "WCAG21")) != null ? _b2 : contrastLstar(color, "black")
    };
  } catch {
    return { white: contrastLstar(color, "white"), black: contrastLstar(color, "black") };
  }
}
function contrastColor(c4, backdrop = "white") {
  try {
    const { white: white2, black } = contrastRatios(c4, backdrop);
    return white2 > black ? "white" : "black";
  } catch {
    return "black";
  }
}
function detectGamut(colorStr) {
  let gamut = "srgb";
  if (!colorStr || colorStr.startsWith("#")) return gamut;
  try {
    const c4 = parseCSSColor(colorStr);
    const srgb = { spaceId: "srgb", coords: to(c4, "srgb").coords, alpha: null };
    const p3 = { spaceId: "p3", coords: to(c4, "p3").coords, alpha: null };
    const rec2020 = { spaceId: "rec2020", coords: to(c4, "rec2020").coords, alpha: null };
    const xyz = { spaceId: "xyz", coords: to(c4, "xyz").coords, alpha: null };
    if (inGamut(xyz)) gamut = "xyz";
    if (inGamut(rec2020)) gamut = "rec2020";
    if (inGamut(p3)) gamut = "p3";
    if (inGamut(srgb)) gamut = "srgb";
  } catch {
  }
  return gamut;
}
function getColorJSSpaceID(space) {
  if (space === "display-p3") return "p3";
  if (space === "a98-rgb") return "a98rgb";
  return space;
}
function isSameColorSpace(a2, b2) {
  if (a2 === b2) return true;
  if (a2 === "hex" || b2 === "hex") return false;
  try {
    return ColorSpace.get(getColorJSSpaceID(a2)).id === ColorSpace.get(getColorJSSpaceID(b2)).id;
  } catch {
    return false;
  }
}
const POWERLESS_EPSILON = 1e-9;
function colorCoords(value, space) {
  if (!COLOR_SPACES.includes(space)) throw new RangeError(`Unsupported color space: ${space}`);
  const target = space === "hex" ? "srgb" : space;
  const parsed = parseCSSColor(value);
  const converted = to(parsed, getColorJSSpaceID(target));
  const num = (n2) => n2 === null || Number.isNaN(n2) ? 0 : n2;
  let [x, y2, z] = converted.coords.map(num);
  if (target === "hsl" && (Math.abs(y2) < POWERLESS_EPSILON || Math.abs(z) < POWERLESS_EPSILON || Math.abs(z - 100) < POWERLESS_EPSILON)) {
    x = 0;
    y2 = 0;
  } else if (target === "hwb" && y2 + z >= 100 - POWERLESS_EPSILON) x = 0;
  if (target === "hsl" || target === "hwb") x = (x % 360 + 360) % 360;
  else if (target === "lch" || target === "oklch") z = (z % 360 + 360) % 360;
  return { space: target, coords: [x, y2, z], alpha: num(parsed.alpha) };
}
function reverseColorJSSpaceID(space) {
  if (space === "p3") return "display-p3";
  if (space === "a98rgb") return "a98-rgb";
  return space;
}
function alphaToString(alpha) {
  return alpha === "100" || alpha === 100 ? "" : ` / ${alpha}%`;
}
function isRGBLike(space) {
  return [
    "srgb-linear",
    "display-p3",
    "rec2020",
    "a98-rgb",
    "prophoto",
    "xyz",
    "xyz-d50",
    "xyz-d65"
  ].includes(space);
}
function rgbColor(space, r2, g2, b2, a2) {
  const s2 = space === "prophoto" ? "prophoto-rgb" : space;
  return `color(${s2} ${r2}% ${g2}% ${b2}%${alphaToString(a2)})`;
}
function formatChannel(space, key, val) {
  const round = (n2, d2 = 0) => Number(n2.toFixed(d2));
  if (space === "oklab") {
    if (key === "L") return String(round(val, 0));
    if (key === "A" || key === "B") return round(val, 2) === 0 ? "0" : round(val, 2).toFixed(2);
  } else if (space === "oklch") {
    if (key === "L") return String(round(val, 0));
    if (key === "C") return String(round(val, 0));
    if (key === "H") return String(round(val, 0));
  } else if (space === "lab") {
    if (key === "L") return String(round(val, 0));
    if (key === "A" || key === "B") return String(round(val, 0));
  } else if (space === "lch") {
    if (key === "L" || key === "C" || key === "H") return String(round(val, 0));
  } else if (space === "hsl" || space === "hwb") {
    if (key === "H") return String(round(val, 0));
    if (key === "S" || key === "L" || key === "W" || key === "B") return String(round(val, 0));
  } else if (space === "srgb" || space === "hex") {
    if (key === "R" || key === "G" || key === "B") return String(round(val, 0));
  } else {
    const rgbLike = [
      "srgb-linear",
      "display-p3",
      "rec2020",
      "a98-rgb",
      "prophoto",
      "xyz",
      "xyz-d50",
      "xyz-d65"
    ];
    if (rgbLike.includes(space) && (key === "R" || key === "G" || key === "B")) {
      return String(round(val, 0));
    }
  }
  if (key === "ALP") return String(round(val, 0));
  return String(round(val, 2));
}
const DEFAULT_BITS = 16;
function channelRange(space, key) {
  if (key === "H") return 360;
  if (space === "oklab" && (key === "A" || key === "B")) return 1;
  if (space === "lab" && (key === "A" || key === "B")) return 254;
  if (space === "oklch" && key === "C") return 125;
  return 100;
}
const MAX_DECIMALS = 6;
function serializeChannel(space, key, val, bits) {
  if (val == null || !Number.isFinite(val)) return "0";
  val = Number(val.toPrecision(12));
  bits != null ? bits : bits = DEFAULT_BITS;
  const tolerance = channelRange(space, key) / (2 ** bits - 1) / 2;
  const display = formatChannel(space, key, val);
  for (let d2 = 0; d2 <= MAX_DECIMALS; d2++) {
    const f2 = 10 ** d2;
    const rounded = Math.floor(val * f2 + 0.5) / f2;
    const ok = Math.abs(rounded - val) <= tolerance && formatChannel(space, key, rounded) === display;
    if (ok) return String(rounded + 0);
  }
  return String(val + 0);
}
const expandHex = (hex) => hex.length === 4 || hex.length === 5 ? "#" + [...hex.slice(1)].map((c4) => c4 + c4).join("") : hex;
const noLeadZero = (v2) => String(v2).replace(/^(-?)0\./, "$1.");
function gencolor(space, ch) {
  var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j;
  const L = (_a2 = ch.L) != null ? _a2 : 50;
  const A = (_b2 = ch.A) != null ? _b2 : 0;
  const B = (_c2 = ch.B) != null ? _c2 : 0;
  const C = (_d2 = ch.C) != null ? _d2 : 0;
  const H = (_e2 = ch.H) != null ? _e2 : 0;
  const S = (_f = ch.S) != null ? _f : 0;
  const W = (_g = ch.W) != null ? _g : 0;
  const R = (_h = ch.R) != null ? _h : 0;
  const G = (_i = ch.G) != null ? _i : 0;
  const ALP = (_j = ch.ALP) != null ? _j : 100;
  switch (space) {
    case "oklab":
      return `oklab(${L}% ${noLeadZero(A)} ${noLeadZero(B)}${alphaToString(ALP)})`;
    case "oklch":
      return `oklch(${L}% ${C}% ${H}${alphaToString(ALP)})`;
    case "lab":
      return `lab(${L}% ${noLeadZero(A)} ${noLeadZero(B)}${alphaToString(ALP)})`;
    case "lch":
      return `lch(${L}% ${C}% ${H}${alphaToString(ALP)})`;
    case "hsl":
      return `hsl(${H} ${S}% ${L}%${alphaToString(ALP)})`;
    case "hwb":
      return `hwb(${H} ${W}% ${B}%${alphaToString(ALP)})`;
    case "srgb":
      return `rgb(${R}% ${G}% ${B}%${alphaToString(ALP)})`;
    case "hex": {
      const toByte = (pct2) => Math.round(Number(pct2) * 255 / 100);
      const r2 = toByte(R);
      const g2 = toByte(G);
      const b2 = toByte(B);
      const a2 = Number(ALP);
      const rh = r2.toString(16).padStart(2, "0");
      const gh = g2.toString(16).padStart(2, "0");
      const bh = b2.toString(16).padStart(2, "0");
      const canShorten = rh[0] === rh[1] && gh[0] === gh[1] && bh[0] === bh[1];
      if (a2 < 100) {
        const alpha = toByte(a2);
        const ah = alpha.toString(16).padStart(2, "0");
        if (canShorten && ah[0] === ah[1]) {
          return `#${rh[0]}${gh[0]}${bh[0]}${ah[0]}`;
        }
        return `#${rh}${gh}${bh}${ah}`;
      }
      if (canShorten) {
        return `#${rh[0]}${gh[0]}${bh[0]}`;
      }
      return `#${rh}${gh}${bh}`;
    }
    default:
      if (isRGBLike(space)) return rgbColor(space, R, G, B, ALP);
      return "oklch(75% 75% 180)";
  }
}
function preprocessColorInput(raw) {
  let s2 = raw.replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").trim();
  s2 = s2.replace(/^[\w-]+\s*:\s*/, "");
  s2 = s2.replace(/\s*;+$/, "");
  if (/^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s2)) s2 = `#${s2}`;
  return s2;
}
function readChannels(space, colorStr) {
  var _a2, _b2;
  let c4 = getColor(parseCSSColor(colorStr));
  const actualSpace = space === "hex" ? "srgb" : space;
  const targetId = getColorJSSpaceID(actualSpace);
  if (c4.space.id !== targetId) {
    c4 = to(c4, targetId);
  }
  const id = reverseColorJSSpaceID(c4.space.id);
  const s2 = id === "rgb" ? "srgb" : id;
  const ch = {};
  const n2 = (v2) => v2 == null || !Number.isFinite(v2) ? 0 : v2;
  const hue = (v2) => (n2(v2) % 360 + 360) % 360;
  if (s2 === "oklab") {
    const [l2, a2, b2] = c4.coords;
    ch.L = n2(l2) * 100;
    ch.A = n2(a2);
    ch.B = n2(b2);
  } else if (s2 === "oklch") {
    const [minChroma, maxChroma] = (_a2 = OKLCH.coords.c.refRange) != null ? _a2 : [0, 0.4];
    const [l2, cc, h2] = c4.coords;
    ch.L = n2(l2) * 100;
    ch.C = (n2(cc) - minChroma) / (maxChroma - minChroma) * 100;
    ch.H = hue(h2);
  } else if (s2 === "lab") {
    const [l2, a2, b2] = c4.coords;
    ch.L = n2(l2);
    ch.A = n2(a2);
    ch.B = n2(b2);
  } else if (s2 === "lch") {
    const [l2, cc, h2] = c4.coords;
    ch.L = n2(l2);
    ch.C = n2(cc) / 1.5;
    ch.H = hue(h2);
  } else if (s2 === "hsl" || s2 === "hwb") {
    const [h2, x, y2] = c4.coords;
    ch.H = hue(h2);
    if (s2 === "hsl") {
      ch.S = n2(x);
      ch.L = n2(y2);
    } else {
      ch.W = n2(x);
      ch.B = n2(y2);
    }
  } else if (s2 === "srgb") {
    const [r2, g2, b2] = toGamut(c4, { space: "srgb", method: "clip" }).coords;
    ch.R = n2(r2) * 100;
    ch.G = n2(g2) * 100;
    ch.B = n2(b2) * 100;
  } else if (isRGBLike(s2)) {
    const [r2, g2, b2] = c4.coords;
    ch.R = n2(r2) * 100;
    ch.G = n2(g2) * 100;
    ch.B = n2(b2) * 100;
  }
  if (Object.keys(ch).length) ch.ALP = n2((_b2 = c4.alpha) != null ? _b2 : 1) * 100;
  return { space: s2, ch };
}
const isByte = (pct2) => {
  const v2 = pct2 * 2.55;
  return Math.abs(v2 - Math.round(v2)) < 1e-6;
};
function parseIntoChannels(space, colorStr) {
  const { space: s2, ch: raw } = readChannels(space, colorStr);
  const ch = {};
  for (const [key, v2] of Object.entries(raw)) {
    const bits = s2 === "srgb" && key !== "ALP" && isByte(v2) ? 10 : void 0;
    ch[key] = serializeChannel(s2, key, v2, bits);
  }
  return { space: s2, ch };
}
function displayChannels(space, colorStr) {
  if (space === "hex") return parseIntoChannels(space, colorStr);
  const { space: s2, ch: raw } = readChannels(space, colorStr);
  const ch = {};
  for (const [key, v2] of Object.entries(raw)) {
    const clamped = (s2 === "oklch" || s2 === "lch") && key === "C" ? Math.min(100, v2) : v2;
    ch[key] = formatChannel(s2, key, clamped);
  }
  return { space: s2, ch };
}
const code = 'var __defProp=Object.defineProperty,__defNormalProp=(e,t,r)=>t in e?__defProp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,__publicField=(e,t,r)=>__defNormalProp(e,"symbol"!=typeof t?t+"":t,r);!function(){"use strict";var e,t,r;function a(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function n(e,t,r=[0,0,0]){const n=a(e,t[0]),o=a(e,t[1]),s=a(e,t[2]);return r[0]=n,r[1]=o,r[2]=s,r}function o(e){return"string"===s(e)}function s(e){return(Object.prototype.toString.call(e).match(/^\\[object\\s+(.*?)\\]$/)[1]||"").toLowerCase()}function i(e){return null===e}function l(e,t){if(0===e)return 0;let r=~~e,a=0;r&&t&&(a=1+~~Math.log10(Math.abs(r)));const n=10**(t-a);return Math.floor(e*n+.5)/n}function c(e,t,r){return isNaN(e)?t:isNaN(t)?e:e+(t-e)*r}function u(e,t,r){return!e||!t||e===t||e[0]===t[0]&&e[1]===t[1]||isNaN(r)||null===r?r:c(t[0],t[1],function(e,t,r){return(r-e)/(t-e)}(e[0],e[1],r))}function h(e,t,r){return Math.max(Math.min(r,t),e)}function d(e,t){return Math.sign(e)===Math.sign(t)?e:-e}function p(e,t){return d(Math.abs(e)**t,e)}function f(e,t){return 0===t?0:e/t}function m(e,t){var r;if(e instanceof t)return!0;const a=t.name;for(;e;){const t=Object.getPrototypeOf(e),n=null==(r=null==t?void 0:t.constructor)?void 0:r.name;if(n===a)return!0;if(!n||"Object"===n)return!1;e=t}return!1}class g{constructor(e,t){var r;if(__publicField(this,"type"),__publicField(this,"coordMeta"),__publicField(this,"coordRange"),__publicField(this,"range"),"object"==typeof e&&(this.coordMeta=e),t&&(this.coordMeta=t,this.coordRange=null!=(r=t.range)?r:t.refRange),"string"==typeof e){let t=e.trim().match(/^(?<type><[a-z]+>)(\\[(?<min>-?[.\\d]+),\\s*(?<max>-?[.\\d]+)\\])?$/);if(!t)throw new TypeError(`Cannot parse ${e} as a type definition.`);this.type=t.groups.type;let{min:r,max:a}=t.groups;(r||a)&&(this.range=[+r,+a])}}get computedRange(){return this.range?this.range:"<percentage>"===this.type?this.percentageRange():"<angle>"===this.type?[0,360]:null}get unit(){return"<percentage>"===this.type?"%":"<angle>"===this.type?"deg":""}resolve(e){if("<angle>"===this.type)return e;let t=this.computedRange,r=this.coordRange;return"<percentage>"===this.type&&(null!=r||(r=this.percentageRange())),u(t,r,e)}serialize(e,t){let r="<percentage>"===this.type?this.percentageRange(100):this.computedRange,a=this.unit;return function(e,{precision:t=16,unit:r}){return i(e)?"none":(e=+l(e,t))+(null!=r?r:"")}(e=u(this.coordRange,r,e),{unit:a,precision:t})}toString(){let e=this.type;if(this.range){let[t="",r=""]=this.range;e+=`[${t},${r}]`}return e}percentageRange(e=1){let t;return t=this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?[0,1]:[-1,1],[t[0]*e,t[1]*e]}static get(e,t){return m(e,this)?e:new this(e,t)}}const b=Symbol("instance");class M{constructor(e,t=e.space){__publicField(this,"type"),__publicField(this,"name"),__publicField(this,"spaceCoords"),__publicField(this,"coords"),__publicField(this,"id"),__publicField(this,"alpha"),e[b]=this,this.type="function",this.name="color",Object.assign(this,e),this.space=t,"custom"!==this.type&&(this.spaceCoords=Object.values(t.coords),this.coords||(this.coords=this.spaceCoords.map(e=>{let t=["<number>","<percentage>"];return"angle"===e.type&&t.push("<angle>"),t})),this.coords=this.coords.map((e,t)=>{let r=this.spaceCoords[t];return"string"==typeof e&&(e=e.trim().split(/\\s*\\|\\s*/)),e.map(e=>g.get(e,r))}))}serializeCoords(e,t,r){return r=e.map((e,t)=>{var a;return g.get(null!=(a=null==r?void 0:r[t])?a:this.coords[t][0],this.spaceCoords[t])}),e.map((e,a)=>r[a].serialize(e,t))}coerceCoords(e,t){return Object.entries(this.space.coords).map(([r,a],n)=>{var o;let s=e[n];if(i(s)||isNaN(s))return s;let l=t[n],c=this.coords[n].find(e=>e.type==l);if(!c){let e=a.name||r;throw new TypeError(`${null!=(o=null!=l?l:null==s?void 0:s.raw)?o:s} not allowed for ${e} in ${this.name}()`)}return s=c.resolve(s),c.range&&(t[n]=c.toString()),s})}canSerialize(){return"function"===this.type||this.serialize}parse(e){return null}static get(e,...t){return!e||m(e,this)?e:e[b]?e[b]:new M(e,...t)}}const y=new class{add(e,t,r){if("string"==typeof arguments[0])(Array.isArray(e)?e:[e]).forEach(function(e){this[e]=this[e]||[],t&&this[e][r?"unshift":"push"](t)},this);else for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1])}run(e,t){this[e]=this[e]||[],this[e].forEach(function(e){e.call(t&&t.context?t.context:t,t)})}},w={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function x(e){return Array.isArray(e)?e:w[e]}function v(e,t,r,a={}){if(e=x(e),t=x(t),!e||!t)throw new TypeError(`Missing white point to convert ${e?"":"from"}${e||t?"":"/"}${t?"":"to"}`);if(e===t)return r;let o={W1:e,W2:t,XYZ:r,options:a};if(y.run("chromatic-adaptation-start",o),o.M||(o.W1===w.D65&&o.W2===w.D50?o.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:o.W1===w.D50&&o.W2===w.D65&&(o.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),y.run("chromatic-adaptation-end",o),o.M)return n(o.XYZ,o.M);throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.")}const I={gamut_mapping:"css",precision:5,deltaE:"76",verbose:"test"!==(null==(r=null==(t=null==(e=null==globalThis?void 0:globalThis.process)?void 0:e.env)?void 0:t.NODE_ENV)?void 0:r.toLowerCase()),warn:function(e){var t,r;this.verbose&&(null==(r=null==(t=null==globalThis?void 0:globalThis.console)?void 0:t.warn)||r.call(t,e))}};const B={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},R={function:/^([a-z]+)\\(((?:calc\\(NaN\\)|.)+?)\\)$/i,number:/^([-+]?(?:[0-9]*\\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(B).join("|")})$`),singleArgument:/\\/?\\s*(none|NaN|calc\\(NaN\\)|[-+\\w.]+(?:%|deg|g?rad|turn)?)/g};function k(e,t){if(Array.isArray(e))return e.map(e=>k(e,t));if(!e)throw new TypeError("Empty color reference");o(e)&&(e=function(e,t){var r,a,n,o;let s,l={str:null==(r=String(e))?void 0:r.trim(),options:t};if(y.run("parse-start",l),l.color)return l.color;l.parsed=function(e){if(!e)return;let t=(e=e.trim()).match(R.function);if(t){let e=[],r=[],a=!1,n=t[1].toLowerCase(),o=t[2].replace(R.singleArgument,(t,o)=>{let{value:s,meta:i}=function(e){var t;let r={},a=null==(t=e.match(R.unitValue))?void 0:t[0],n=r.raw=e;return a?(r.type="%"===a?"<percentage>":"<angle>",r.unit=a,r.unitless=Number(n.slice(0,-a.length)),n=r.unitless*B[a]):R.number.test(n)?(n=Number(n),r.type="<number>"):"none"===n?n=null:"NaN"===n||"calc(NaN)"===n?(n=NaN,r.type="<number>"):r.type="<ident>",{value:n,meta:r}}(o);return(t.startsWith("/")||"color"!==n&&3===e.length)&&(a=!0),e.push(s),r.push(i),""});return{name:n,args:e,argMeta:r,lastAlpha:a,commas:o.includes(","),rawName:t[1],rawArgs:t[2]}}}(l.str);let c=l.options?null!=(a=l.options.parseMeta)?a:l.options.meta:null;if(l.parsed){let t,r,a=l.parsed.name,i=l.parsed.args,u=i.map((e,t)=>{var r;return null==(r=l.parsed.argMeta[t])?void 0:r.type});if("color"===a){let s=i.shift();u.shift();let c=s.startsWith("--")?s.substring(2):`--${s}`,h=[s,c];if(t=_.findFormat({name:a,id:h,type:"function"}),!t){let t,r=s in _.registry?s:c;if(r in _.registry){let a=null==(o=null==(n=_.registry[r].formats)?void 0:n.color)?void 0:o.id;a&&(t=`Did you mean ${e.replace("color("+s,"color("+a)}?`)}throw new TypeError(`Cannot parse ${l.str}. `+(null!=t?t:"Missing a plugin?"))}r=t.space,t.id.startsWith("--")&&!s.startsWith("--")&&I.warn(`${r.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${t.id}) instead of color(${s}).`),s.startsWith("--")&&!t.id.startsWith("--")&&I.warn(`${r.name} is a standard space and supported in the CSS spec. Use color(${t.id}) instead of prefixed color(${s}).`)}else t=_.findFormat({name:a,type:"function"}),r=t.space;c&&Object.assign(c,{format:t,formatId:t.name,types:u,commas:l.parsed.commas});let h=1;l.parsed.lastAlpha&&(h=l.parsed.args.pop(),c&&(c.alphaType=u.pop()));let d=t.coords.length;if(i.length!==d)throw new TypeError(`Expected ${d} coordinates for ${r.id} in ${l.str}), got ${i.length}`);i=t.coerceCoords(i,u),s={spaceId:r.id,coords:i,alpha:h}}else e:for(let i of _.all)for(let e in i.formats){let t=i.formats[e];if("custom"!==t.type)continue;if(t.test&&!t.test(l.str))continue;let r=i.getFormat(t),a=r.parse(l.str);if(a){c&&Object.assign(c,{format:r,formatId:e}),s=a;break e}}if(!s)throw new TypeError(`Could not parse ${e} as a color. Missing a plugin?`);return s.alpha=i(s.alpha)?s.alpha:void 0===s.alpha?1:h(0,s.alpha,1),s}(e,t));let r=e.space||e.spaceId;return"string"==typeof r&&(e.space=_.get(r)),void 0===e.alpha&&(e.alpha=1),e}const C=class e{constructor(t){var r,a,n,o,s,i;this.id=t.id,this.name=t.name,this.base=t.base?e.get(t.base):null,this.aliases=t.aliases,this.base&&(this.fromBase=t.fromBase,this.toBase=t.toBase);let l=null!=(r=t.coords)?r:this.base.coords;for(let e in l)"name"in l[e]||(l[e].name=e);this.coords=l;let c=null!=(n=null!=(a=t.white)?a:this.base.white)?n:"D65";this.white=x(c),this.formats=null!=(o=t.formats)?o:{};for(let e in this.formats){let t=this.formats[e];t.type||(t.type="function"),t.name||(t.name=e)}(null==(s=this.formats.color)?void 0:s.id)||(this.formats.color={...null!=(i=this.formats.color)?i:{},id:t.cssId||this.id}),t.gamutSpace?this.gamutSpace="self"===t.gamutSpace?this:e.get(t.gamutSpace):this.isPolar?this.gamutSpace=this.base:this.gamutSpace=this,this.gamutSpace.isUnbounded&&(this.inGamut=(e,t)=>!0),this.referred=t.referred,Object.defineProperty(this,"path",{value:z(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),y.run("colorspace-init-end",this)}inGamut(e,{epsilon:t=75e-6}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:t});let r=Object.values(this.coords);return e.every((e,a)=>{let n=r[a];if("angle"!==n.type&&n.range){if(i(e))return!0;let[r,a]=n.range;return(void 0===r||e>=r-t)&&(void 0===a||e<=a+t)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!("range"in e))}get cssId(){var e,t;return(null==(t=null==(e=this.formats)?void 0:e.color)?void 0:t.id)||this.id}get isPolar(){for(let e in this.coords)if("angle"===this.coords[e].type)return!0;return!1}getFormat(e){if(!e)return null;"default"===e?e=Object.values(this.formats)[0]:"string"==typeof e&&(e=this.formats[e]);let t=M.get(e,this);return t!==e&&e.name in this.formats&&(this.formats[e.name]=t),t}equals(e){return!!e&&(this===e||this.id===e||this.id===e.id)}to(t,r){if(1===arguments.length){const e=k(t);[t,r]=[e.space,e.coords]}if(t=e.get(t),this.equals(t))return r;r=r.map(e=>i(e)?0:e);let a,n,o=this.path,s=t.path;for(let e=0;e<o.length&&o[e].equals(s[e]);e++)a=o[e],n=e;if(!a)throw new Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);for(let e=o.length-1;e>n;e--)r=o[e].toBase(r);for(let e=n+1;e<s.length;e++)r=s[e].fromBase(r);return r}from(t,r){if(1===arguments.length){const e=k(t);[t,r]=[e.space,e.coords]}return(t=e.get(t)).to(this,r)}toString(){return`${this.name} (${this.id})`}getMinCoords(){var e;let t=[];for(let r in this.coords){let a=this.coords[r],n=a.range||a.refRange;t.push(null!=(e=null==n?void 0:n.min)?e:0)}return t}static get all(){return[...new Set(Object.values(e.registry))]}static register(e,t){if(1===arguments.length&&(e=(t=arguments[0]).id),t=this.get(t),this.registry[e]&&this.registry[e]!==t)throw new Error(`Duplicate color space registration: \'${e}\'`);if(this.registry[e]=t,1===arguments.length&&t.aliases)for(let r of t.aliases)this.register(r,t);return t}static get(t,...r){if(!t||m(t,this))return t;if("string"===s(t)){let r=e.registry[t.toLowerCase()];if(!r)throw new TypeError(`No color space found with id = "${t}"`);return r}if(r.length)return e.get(...r);throw new TypeError(`${t} is not a valid color space`)}static findFormat(t,r=e.all){if(!t)return null;"string"==typeof t&&(t={name:t});for(let e of r)for(let[r,a]of Object.entries(e.formats)){null!=a.name||(a.name=r),null!=a.type||(a.type="function");let n=!(t.name&&a.name!==t.name||t.type&&a.type!==t.type);if(t.id){let e=a.ids||[a.id],r=Array.isArray(t.id)?t.id:[t.id];n&&(n=r.some(t=>e.includes(t)))}if(n){let t=M.get(a,e);return t!==a&&(e.formats[a.name]=t),t}}return null}static resolveCoord(t,r){var a;let n,o,i=s(t);if("string"===i?t.includes(".")?[n,o]=t.split("."):[n,o]=[,t]:Array.isArray(t)?[n,o]=t:(n=t.space,o=t.coordId),n=e.get(n),n||(n=r),!n)throw new TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);if(i=s(o),"number"===i||"string"===i&&o>=0){let e=Object.entries(n.coords)[o];if(e)return{space:n,id:e[0],index:o,...e[1]}}n=e.get(n);let l=o.toLowerCase(),c=0;for(let e in n.coords){let t=n.coords[e];if(e.toLowerCase()===l||(null==(a=t.name)?void 0:a.toLowerCase())===l)return{space:n,id:e,index:c,...t};c++}throw new TypeError(`No "${o}" coordinate found in ${n.name}. Its coordinates are: ${Object.keys(n.coords).join(", ")}`)}};__publicField(C,"registry",{}),__publicField(C,"DEFAULT_FORMAT",{type:"functions",name:"color"});let _=C;function z(e){let t=[e];for(let r=e;r=r.base;)t.push(r);return t}const W=new _({id:"xyz-d65",name:"XYZ D65",coords:{x:{refRange:[0,1],name:"X"},y:{refRange:[0,1],name:"Y"},z:{refRange:[0,1],name:"Z"}},white:"D65",formats:{color:{ids:["xyz-d65","xyz"]}},aliases:["xyz"]});class E extends _{constructor(e){e.coords||(e.coords={r:{range:[0,1],name:"Red"},g:{range:[0,1],name:"Green"},b:{range:[0,1],name:"Blue"}}),e.base||(e.base=W),e.toXYZ_M&&e.fromXYZ_M&&(null!=e.toBase||(e.toBase=t=>{let r=n(t,e.toXYZ_M);return this.white!==this.base.white&&(r=v(this.white,this.base.white,r)),r}),null!=e.fromBase||(e.fromBase=t=>n(t=v(this.base.white,this.white,t),e.fromXYZ_M))),null!=e.referred||(e.referred="display"),super(e)}}function S(e,t){e=k(e);let r,a=_.get(t,null==t?void 0:t.space),n=null==t?void 0:t.precision;return r=!a||e.space.equals(a)?e.coords.slice():a.from(e),void 0===n?r:r.map(e=>l(e,n))}function $(e,t){var r;if(e=k(e),"alpha"===t)return null!=(r=e.alpha)?r:1;let{space:a,index:n}=_.resolveCoord(t,e.space);return S(e,a)[n]}function j(e,t,r,a){return e=k(e),Array.isArray(t)&&([t,r,a]=[e.space,t,r]),t=_.get(t),e.coords=t===e.space?r.slice():t.to(e.space,r),void 0!==a&&(e.alpha=a),e}function q(e,t,r){if(e=k(e),2===arguments.length&&"object"===s(arguments[1])){let t=arguments[1];for(let r in t)q(e,r,t[r])}else if("function"==typeof r&&(r=r($(e,t))),"alpha"===t)e.alpha=r;else{let{space:a,index:n}=_.resolveCoord(t,e.space),o=S(e,a);o[n]=r,j(e,a,o)}return e}j.returns="color",q.returns="color";const P=new _({id:"xyz-d50",name:"XYZ D50",white:"D50",base:W,fromBase:e=>v(W.white,"D50",e),toBase:e=>v("D50",W.white,e)}),O=216/24389,A=24/116,L=24389/27;let D=w.D50;const N=new _({id:"lab",name:"Lab",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:D,base:P,fromBase(e){let t=e.map((e,t)=>e/D[t]).map(e=>e>O?Math.cbrt(e):(L*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let[t,r,a]=e,n=[];return n[1]=(t+16)/116,n[0]=r/500+n[1],n[2]=n[1]-a/200,[n[0]>A?Math.pow(n[0],3):(116*n[0]-16)/L,e[0]>8?Math.pow((e[0]+16)/116,3):e[0]/L,n[2]>A?Math.pow(n[2],3):(116*n[2]-16)/L].map((e,t)=>e*D[t])},formats:{lab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function T(e){return"number"!=typeof e?e:(e%360+360)%360}const H=new _({id:"lch",name:"LCH",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,150],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:N,fromBase(e){if(void 0===this.ε){let e=Object.values(this.base.coords)[1].refRange,t=e[1]-e[0];this.ε=t/1e5}let[t,r,a]=e,n=Math.abs(r)<this.ε&&Math.abs(a)<this.ε,o=n?null:T(180*Math.atan2(a,r)/Math.PI);return[t,n?0:Math.sqrt(r**2+a**2),o]},toBase(e){let[t,r,a]=e,n=null,o=null;return i(a)||(r=r<0?0:r,n=r*Math.cos(a*Math.PI/180),o=r*Math.sin(a*Math.PI/180)),[t,n,o]},formats:{lch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),F=25**7,X=Math.PI,Y=180/X,Z=X/180;function J(e){const t=e*e;return t*t*t*e}function G(e,t,{kL:r=1,kC:a=1,kH:n=1}={}){[e,t]=k([e,t]);let[o,s,i]=N.from(e),l=H.from(N,[o,s,i])[1],[c,u,h]=N.from(t),d=H.from(N,[c,u,h])[1];l<0&&(l=0),d<0&&(d=0);let p=J((l+d)/2),f=.5*(1-Math.sqrt(p/(p+F))),m=(1+f)*s,g=(1+f)*u,b=Math.sqrt(m**2+i**2),M=Math.sqrt(g**2+h**2),y=0===m&&0===i?0:Math.atan2(i,m),w=0===g&&0===h?0:Math.atan2(h,g);y<0&&(y+=2*X),w<0&&(w+=2*X),y*=Y,w*=Y;let x,v=c-o,B=M-b,R=w-y,C=y+w,_=Math.abs(R);b*M===0?x=0:_<=180?x=R:R>180?x=R-360:R<-180?x=R+360:I.warn("the unthinkable has happened");let z,W=2*Math.sqrt(M*b)*Math.sin(x*Z/2),E=(o+c)/2,S=(b+M)/2,$=J(S);z=b*M===0?C:_<=180?C/2:C<360?(C+360)/2:(C-360)/2;let j=(E-50)**2,q=1+.015*j/Math.sqrt(20+j),P=1+.045*S,O=1;O-=.17*Math.cos((z-30)*Z),O+=.24*Math.cos(2*z*Z),O+=.32*Math.cos((3*z+6)*Z),O-=.2*Math.cos((4*z-63)*Z);let A=1+.015*S*O,L=30*Math.exp(-1*((z-275)/25)**2),D=2*Math.sqrt($/($+F)),T=(v/(r*q))**2;return T+=(B/(a*P))**2,T+=(W/(n*A))**2,T+=-1*Math.sin(2*L*Z)*D*(B/(a*P))*(W/(n*A)),Math.sqrt(T)}const U=[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],V=[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],Q=[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],K=[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]],ee=new _({id:"oklab",name:"Oklab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:W,fromBase(e){let t=n(e,U);return t[0]=Math.cbrt(t[0]),t[1]=Math.cbrt(t[1]),t[2]=Math.cbrt(t[2]),n(t,Q,t)},toBase(e){let t=n(e,K);return t[0]=t[0]**3,t[1]=t[1]**3,t[2]=t[2]**3,n(t,V,t)},formats:{oklab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function te(e,t){[e,t]=k([e,t]);let[r,a,n]=ee.from(e),[o,s,i]=ee.from(t),l=r-o,c=a-s,u=n-i;return Math.sqrt(l**2+c**2+u**2)}function re(e,t,{epsilon:r=75e-6}={}){e=k(e),t||(t=e.space),t=_.get(t);let a=e.coords;return t!==e.space&&(a=t.from(e)),t.inGamut(a,{epsilon:r})}function ae(e){return{space:e.space,coords:e.coords.slice(),alpha:e.alpha}}const ne=Math.PI/180,oe=new _({id:"xyz-abs-d65",cssId:"--xyz-abs-d65",name:"Absolute XYZ D65",coords:{x:{refRange:[0,9504.7],name:"Xa"},y:{refRange:[0,1e4],name:"Ya"},z:{refRange:[0,10888.3],name:"Za"}},base:W,fromBase:e=>e.map(e=>203*e),toBase:e=>e.map(e=>e/203)}),se=1.15,ie=.66,le=2610/16384,ce=16384/2610,ue=.8359375,he=2413/128,de=18.6875,pe=1.7*2523/32,fe=32/(1.7*2523),me=-.56,ge=16295499532821565e-27,be=[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],Me=[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ye=[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],we=[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]],xe=new _({id:"jzazbz",name:"Jzazbz",coords:{jz:{refRange:[0,1],name:"Jz"},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:oe,fromBase(e){let[t,r,a]=e,o=n([se*t-(se-1)*a,ie*r-(ie-1)*t,a],be).map(function(e){let t=ue+he*p(e/1e4,le),r=1+de*p(e/1e4,le);return p(t/r,pe)}),[s,i,l]=n(o,ye);return[(1+me)*s/(1+me*s)-ge,i,l]},toBase(e){let[t,r,a]=e,o=n([(t+ge)/(1+me-me*(t+ge)),r,a],we).map(function(e){let t=ue-p(e,fe),r=de*p(e,fe)-he;return 1e4*p(t/r,ce)}),[s,i,l]=n(o,Me),c=(s+(se-1)*l)/se;return[c,(i+(ie-1)*c)/ie,l]},formats:{jzazbz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),ve=new _({id:"jzczhz",name:"JzCzHz",coords:{jz:{refRange:[0,1],name:"Jz"},cz:{refRange:[0,.26],name:"Chroma"},hz:{refRange:[0,360],type:"angle",name:"Hue"}},base:xe,fromBase:H.fromBase,toBase:H.toBase,formats:{jzczhz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),Ie=.8359375,Be=2413/128,Re=18.6875,ke=2610/16384,Ce=16384/2610,_e=32/2523,ze=[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],We=[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],Ee=[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],Se=[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]],$e=new _({id:"ictcp",name:"ICTCP",coords:{i:{refRange:[0,1],name:"I"},ct:{refRange:[-.5,.5],name:"CT"},cp:{refRange:[-.5,.5],name:"CP"}},base:oe,fromBase:e=>{return t=n(e,ze),n(t.map(function(e){return((Ie+Be*(e/1e4)**ke)/(1+Re*(e/1e4)**ke))**78.84375}),We);var t},toBase(e){let t=function(e){return n(e,Ee).map(function(e){return 1e4*(Math.max(e**_e-Ie,0)/(Be-Re*e**_e))**Ce})}(e);return n(t,Se)},formats:{ictcp:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),je=w.D65,qe=1/.42,Pe=2*Math.PI,Oe=[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],Ae=[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],Le=[[460,451,288],[460,-891,-261],[460,-220,-6300]],De={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},Ne={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},Te=180/Math.PI,He=Math.PI/180;function Fe(e,t){return e.map(e=>{const r=p(t*Math.abs(e)*.01,.42);return 400*d(r,e)/(r+27.13)})}function Xe(e,t,r,a,o){const s={};s.discounting=o,s.refWhite=e,s.surround=a;const i=e.map(e=>100*e);s.la=t,s.yb=r;const l=i[1],u=n(i,Oe);let h=De[s.surround];const d=h[0];s.c=h[1],s.nc=h[2];const p=(1/(5*s.la+1))**4;s.fl=p*s.la+.1*(1-p)*(1-p)*Math.cbrt(5*s.la),s.flRoot=s.fl**.25,s.n=s.yb/l,s.z=1.48+Math.sqrt(s.n),s.nbb=.725*s.n**-.2,s.ncb=s.nbb;const f=Math.max(Math.min(d*(1-1/3.6*Math.exp((-s.la-42)/92)),1),0);s.dRgb=u.map(e=>c(1,l/e,f)),s.dRgbInv=s.dRgb.map(e=>1/e);const m=Fe(u.map((e,t)=>e*s.dRgb[t]),s.fl);return s.aW=s.nbb*(2*m[0]+m[1]+.05*m[2]),s}const Ye=Xe(je,64/Math.PI*.2,20,"average",!1);function Ze(e,t){if(!(void 0!==e.J^void 0!==e.Q))throw new Error("Conversion requires one and only one: \'J\' or \'Q\'");if(!(void 0!==e.C^void 0!==e.M^void 0!==e.s))throw new Error("Conversion requires one and only one: \'C\', \'M\' or \'s\'");if(!(void 0!==e.h^void 0!==e.H))throw new Error("Conversion requires one and only one: \'h\' or \'H\'");if(0===e.J||0===e.Q)return[0,0,0];let r=0;r=void 0!==e.h?T(e.h)*He:function(e){let t=(e%400+400)%400;const r=Math.floor(.01*t);t%=100;const[a,n]=Ne.h.slice(r,r+2),[o,s]=Ne.e.slice(r,r+2);return T((t*(s*a-o*n)-100*a*s)/(t*(s-o)-100*s))}(e.H)*He;const a=Math.cos(r),o=Math.sin(r);let s=0;void 0!==e.J?s=.1*p(e.J,.5):void 0!==e.Q&&(s=.25*t.c*e.Q/((t.aW+4)*t.flRoot));let i=0;void 0!==e.C?i=e.C/s:void 0!==e.M?i=e.M/t.flRoot/s:void 0!==e.s&&(i=4e-4*e.s**2*(t.aW+4)/t.c);const l=p(i*Math.pow(1.64-Math.pow(.29,t.n),-.73),10/9),c=.25*(Math.cos(r+2)+3.8),u=t.aW*p(s,2/t.c/t.z),h=5e4/13*t.nc*t.ncb*c,m=u/t.nbb,g=23*(m+.305)*f(l,23*h+l*(11*a+108*o)),b=function(e,t){const r=100/t*2588.068098016295;return e.map(e=>{const t=Math.abs(e);return d(r*p(t/(400-t),qe),e)})}(n([m,g*a,g*o],Le).map(e=>1*e/1403),t.fl);return n(b.map((e,r)=>e*t.dRgbInv[r]),Ae).map(e=>e/100)}function Je(e,t){const r=Fe(n(e.map(e=>100*e),Oe).map((e,r)=>e*t.dRgb[r]),t.fl),a=r[0]+(-12*r[1]+r[2])/11,o=(r[0]+r[1]-2*r[2])/9,s=(Math.atan2(o,a)%Pe+Pe)%Pe,i=.25*(Math.cos(s+2)+3.8),l=p(5e4/13*t.nc*t.ncb*f(i*Math.sqrt(a**2+o**2),r[0]+r[1]+1.05*r[2]+.305),.9)*Math.pow(1.64-Math.pow(.29,t.n),.73),c=p(t.nbb*(2*r[0]+r[1]+.05*r[2])/t.aW,.5*t.c*t.z),u=100*p(c,2),h=4/t.c*c*(t.aW+4)*t.flRoot,d=l*c,m=d*t.flRoot,g=T(s*Te),b=function(e){let t=T(e);t<=Ne.h[0]&&(t+=360);const r=function(e,t,r=0,a=e.length){for(;r<a;){const n=r+a>>1;e[n]<t?r=n+1:a=n}return r}(Ne.h,t)-1,[a,n]=Ne.h.slice(r,r+2),[o,s]=Ne.e.slice(r,r+2),i=(t-a)/o;return Ne.H[r]+100*i/(i+(n-t)/s)}(g);return{J:u,C:d,h:g,s:50*p(t.c*l/(t.aW+4),.5),Q:h,M:m,H:b}}new _({id:"cam16-jmh",cssId:"--cam16-jmh",name:"CAM16-JMh",coords:{j:{refRange:[0,100],name:"J"},m:{refRange:[0,105],name:"Colorfulness"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:W,fromBase(e){void 0===this.ε&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);const t=Je(e,Ye),r=Math.abs(t.M)<this.ε;return[t.J,r?0:t.M,r?null:t.h]},toBase:e=>Ze({J:e[0],M:e[1],h:e[2]},Ye)});const Ge=216/24389,Ue=24389/27;function Ve(e){return e>8?Math.pow((e+16)/116,3):e/Ue}const Qe=Xe(w.D65,200/Math.PI*Ve(50),100*Ve(50),"average",!1),Ke=new _({id:"hct",name:"HCT",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},c:{refRange:[0,145],name:"Colorfulness"},t:{refRange:[0,100],name:"Tone"}},base:W,fromBase(e){void 0===this.ε&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=function(e){const t=116*((r=e[1])>Ge?Math.cbrt(r):(Ue*r+16)/116)-16;var r;if(0===t)return[0,0,0];const a=Je(e,Qe);return[T(a.h),a.C,t]}(e);return t[1]<this.ε&&(t[1]=0,t[0]=null),t},toBase:e=>function(e,t){let[r,a,n]=e,o=[],s=0;if(0===n)return[0,0,0];let i=Ve(n);s=n>0?.00379058511492914*n**2+.608983189401032*n+.9155088574762233:9514440756550361e-21*n**2+.08693057439788597*n-21.928975842194614;let l=0,c=1/0;for(;l<=15;){o=Ze({J:s,C:a,h:r},t);const e=Math.abs(o[1]-i);if(e<c){if(e<=2e-12)return o;c=e}s-=(o[1]-i)*s/(2*o[1]),l+=1}return Ze({J:s,C:a,h:r},t)}(e,Qe),formats:{color:{id:"--hct",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),et=Math.PI/180,tt=[1,.007,.0228];function rt(e){e[1]<0&&(e=Ke.fromBase(Ke.toBase(e)));const t=Math.log(Math.max(1+tt[2]*e[1]*Qe.flRoot,1))/tt[2],r=e[0]*et,a=t*Math.cos(r),n=t*Math.sin(r);return[e[2],a,n]}const at={deltaE76:function(e,t){return function(e,t,r="lab"){let a=(r=_.get(r)).from(e),n=r.from(t);return Math.sqrt(a.reduce((e,t,r)=>{let a=n[r];return i(t)||i(a)?e:e+(a-t)**2},0))}(e,t,"lab")},deltaECMC:function(e,t,{l:r=2,c:a=1}={}){[e,t]=k([e,t]);let[n,o,s]=N.from(e),[,l,c]=H.from(N,[n,o,s]),[u,h,d]=N.from(t),p=H.from(N,[u,h,d])[1];l<0&&(l=0),p<0&&(p=0);let f=n-u,m=l-p,g=(o-h)**2+(s-d)**2-m**2,b=.511;n>=16&&(b=.040975*n/(1+.01765*n));let M,y=.0638*l/(1+.0131*l)+.638;i(c)&&(c=0),M=c>=164&&c<=345?.56+Math.abs(.2*Math.cos((c+168)*ne)):.36+Math.abs(.4*Math.cos((c+35)*ne));let w=Math.pow(l,4),x=Math.sqrt(w/(w+1900)),v=(f/(r*b))**2;return v+=(m/(a*y))**2,v+=g/(y*(x*M+1-x))**2,Math.sqrt(v)},deltaE2000:G,deltaEJz:function(e,t){[e,t]=k([e,t]);let[r,a,n]=ve.from(e),[o,s,l]=ve.from(t),c=r-o,u=a-s;i(n)&&i(l)?(n=0,l=0):i(n)?n=l:i(l)&&(l=n);let h=n-l,d=2*Math.sqrt(a*s)*Math.sin(h/2*(Math.PI/180));return Math.sqrt(c**2+u**2+d**2)},deltaEITP:function(e,t){[e,t]=k([e,t]);let[r,a,n]=$e.from(e),[o,s,i]=$e.from(t);return 720*Math.sqrt((r-o)**2+.25*(a-s)**2+(n-i)**2)},deltaEOK:te,deltaEOK2:function(e,t){[e,t]=k([e,t]);let[r,a,n]=ee.from(e),[o,s,i]=ee.from(t),l=r-o,c=2*(a-s),u=2*(n-i);return Math.sqrt(l**2+c**2+u**2)},deltaEHCT:function(e,t){[e,t]=k([e,t]);let[r,a,n]=rt(Ke.from(e)),[o,s,i]=rt(Ke.from(t));return Math.sqrt((r-o)**2+(a-s)**2+(n-i)**2)}},nt={hct:{method:"hct.c",jnd:2,deltaEMethod:"hct",blackWhiteClamp:{}},"hct-tonal":{method:"hct.c",jnd:0,deltaEMethod:"hct",blackWhiteClamp:{channel:"hct.t",min:0,max:100}}};function ot(e,{method:t=I.gamut_mapping,space:r,deltaEMethod:a="",jnd:n=2,blackWhiteClamp:s}={}){if(e=k(e),o(arguments[1])?r=arguments[1]:r||(r=e.space),re(e,r=_.get(r),{epsilon:0}))return e;let l;if("css"===t)l=function(e,{space:t}={}){const r=.02,a=1e-4;e=k(e),t||(t=e.space),t=_.get(t);const n=_.get("oklch");if(t.isUnbounded)return it(e,t);const o=it(e,n);let s=o.coords[0];if(s>=1){const r=it(st.WHITE,t);return r.alpha=e.alpha,it(r,t)}if(s<=0){const r=it(st.BLACK,t);return r.alpha=e.alpha,it(r,t)}if(re(o,t,{epsilon:0}))return it(o,t);function i(e){const r=it(e,t),a=Object.values(t.coords);return r.coords=r.coords.map((e,t)=>{if("range"in a[t]){const[r,n]=a[t].range;return h(r,e,n)}return e}),r}let l=0,c=o.coords[1],u=!0,d=ae(o),p=i(d),f=te(p,d);if(f<r)return p;for(;c-l>a;){const e=(l+c)/2;if(d.coords[1]=e,u&&re(d,t,{epsilon:0}))l=e;else if(p=i(d),f=te(p,d),f<r){if(r-f<a)break;u=!1,l=e}else c=e}return p}(e,{space:r});else{if("clip"===t||re(e,r))l=it(e,r);else{Object.prototype.hasOwnProperty.call(nt,t)&&({method:t,jnd:n,deltaEMethod:a,blackWhiteClamp:s}=nt[t]);let o=G;if(""!==a)for(let e in at)if("deltae"+a.toLowerCase()===e.toLowerCase()){o=at[e];break}0===n&&(n=1e-16);let c=ot(it(e,r),{method:"clip",space:r});if(o(e,c)>n){if(s&&3===Object.keys(s).length){let t=_.resolveCoord(s.channel),r=$(it(e,t.space),t.id);if(i(r)&&(r=0),r>=s.max)return it({space:"xyz-d65",coords:w.D65},e.space);if(r<=s.min)return it({space:"xyz-d65",coords:[0,0,0]},e.space)}let a=_.resolveCoord(t),c=a.space,u=a.id,h=it(e,c);h.coords.forEach((e,t)=>{i(e)&&(h.coords[t]=0)});let d=(a.range||a.refRange)[0],p=function(e){const t=e?Math.floor(Math.log10(Math.abs(e))):0;return Math.max(parseFloat("1e"+(t-2)),1e-6)}(n),f=d,m=$(h,u);for(;m-f>p;){let e=ae(h);e=ot(e,{space:r,method:"clip"}),o(h,e)-n<p?f=$(h,u):m=$(h,u),q(h,u,(f+m)/2)}l=it(h,r)}else l=c}if("clip"===t||!re(l,r,{epsilon:0})){let e=Object.values(r.coords).map(e=>e.range||[]);l.coords=l.coords.map((t,r)=>{let[a,n]=e[r];return void 0!==a&&(t=Math.max(a,t)),void 0!==n&&(t=Math.min(t,n)),t})}}return r!==e.space&&(l=it(l,e.space)),e.coords=l.coords,e}ot.returns="color";const st={WHITE:{space:ee,coords:[1,0,0],alpha:1},BLACK:{space:ee,coords:[0,0,0],alpha:1}};function it(e,t,{inGamut:r}={}){e=k(e);let a=(t=_.get(t)).from(e),n={space:t,coords:a,alpha:e.alpha};return r&&(n=ot(n,!0===r?void 0:r)),n}it.returns="color";const lt=new E({id:"rec2020-linear",cssId:"--rec2020-linear",name:"Linear REC.2020",white:"D65",toXYZ_M:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ_M:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]}),ct=new E({id:"rec2020",name:"REC.2020",base:lt,toBase:e=>e.map(function(e){let t=e<0?-1:1,r=e*t;return t*Math.pow(r,2.4)}),fromBase:e=>e.map(function(e){let t=e<0?-1:1,r=e*t;return t*Math.pow(r,1/2.4)})}),ut=new E({id:"p3-linear",cssId:"display-p3-linear",name:"Linear P3",white:"D65",toXYZ_M:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ_M:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]}),ht=new E({id:"srgb-linear",name:"Linear sRGB",white:"D65",toXYZ_M:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ_M:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]}),dt={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]};let pt=Array(3).fill("<percentage> | <number>[0, 255]"),ft=Array(3).fill("<number>[0, 255]");const mt=new E({id:"srgb",name:"sRGB",base:ht,fromBase:e=>e.map(e=>{let t=e<0?-1:1,r=e*t;return r>.0031308?t*(1.055*r**(1/2.4)-.055):12.92*e}),toBase:e=>e.map(e=>{let t=e<0?-1:1,r=e*t;return r<=.04045?e/12.92:t*((r+.055)/1.055)**2.4}),formats:{rgb:{coords:pt},rgb_number:{name:"rgb",commas:!0,coords:ft,alpha:!1},color:{},rgba:{coords:pt,commas:!0,alpha:!0},rgba_number:{name:"rgba",commas:!0,coords:ft},hex:{type:"custom",toGamut:!0,test:e=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),parse(e){e.length<=5&&(e=e.replace(/[a-f0-9]/gi,"$&$&"));let t=[];return e.replace(/[a-f0-9]{2}/gi,e=>{t.push(parseInt(e,16)/255)}),{spaceId:"srgb",coords:t.slice(0,3),alpha:t.slice(3)[0]}},serialize:(e,t,{collapse:r=!0,alpha:a}={})=>{(!1!==a&&t<1||!0===a)&&e.push(t),e=e.map(e=>Math.round(255*e));let n=r&&e.every(e=>e%17==0);return"#"+e.map(e=>n?(e/17).toString(16):e.toString(16).padStart(2,"0")).join("")}},keyword:{type:"custom",test:e=>/^[a-z]+$/i.test(e),parse(e){let t={spaceId:"srgb",coords:null,alpha:1};if("transparent"===(e=e.toLowerCase())?(t.coords=dt.black,t.alpha=0):t.coords=dt[e],t.coords)return t}}}}),gt=new E({id:"p3",cssId:"display-p3",name:"P3",base:ut,fromBase:mt.fromBase,toBase:mt.toBase}),bt=new _({id:"hsl",name:"HSL",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:mt,fromBase:e=>{let t=Math.max(...e),r=Math.min(...e),[a,n,o]=e,[s,i,l]=[null,0,(r+t)/2],c=t-r;if(0!==c){switch(i=0===l||1===l?0:(t-l)/Math.min(l,1-l),t){case a:s=(n-o)/c+(n<o?6:0);break;case n:s=(o-a)/c+2;break;case o:s=(a-n)/c+4}s*=60}return i<0&&(s+=180,i=Math.abs(i)),s>=360&&(s-=360),[s,100*i,100*l]},toBase:e=>{let[t,r,a]=e;function n(e){let n=(e+t/30)%12,o=r*Math.min(a,1-a);return a-o*Math.max(-1,Math.min(n-3,9-n,1))}return t%=360,t<0&&(t+=360),r/=100,a/=100,[n(0),n(8),n(4)]},formats:{hsl:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]},hsla:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"],commas:!0,alpha:!0}}}),Mt=new _({id:"hsv",name:"HSV",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},v:{range:[0,100],name:"Value"}},base:mt,fromBase(e){let t=Math.max(...e),r=Math.min(...e),[a,n,o]=e,[s,i,l]=[null,0,t],c=t-r;if(0!==c){switch(t){case a:s=(n-o)/c+(n<o?6:0);break;case n:s=(o-a)/c+2;break;case o:s=(a-n)/c+4}s*=60}return l&&(i=c/l),s>=360&&(s-=360),[s,100*i,100*l]},toBase(e){let[t,r,a]=e;function n(e){let n=(e+t/60)%6;return a-a*r*Math.max(0,Math.min(n,4-n,1))}return t%=360,t<0&&(t+=360),r/=100,a/=100,[n(5),n(3),n(1)]},formats:{color:{id:"--hsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),yt=new _({id:"hwb",name:"HWB",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},w:{range:[0,100],name:"Whiteness"},b:{range:[0,100],name:"Blackness"}},base:Mt,fromBase(e){let[t,r,a]=e;return[t,a*(100-r)/100,100-a]},toBase(e){let[t,r,a]=e;r/=100,a/=100;let n=r+a;if(n>=1)return[t,0,r/n*100];let o=1-a;return[t,100*(0===o?0:1-r/o),100*o]},formats:{hwb:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),wt=new E({id:"a98rgb-linear",cssId:"--a98-rgb-linear",name:"Linear Adobe® 98 RGB compatible",white:"D65",toXYZ_M:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ_M:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]}),xt=new E({id:"a98rgb",cssId:"a98-rgb",name:"Adobe® 98 RGB compatible",base:wt,toBase:e=>e.map(e=>Math.pow(Math.abs(e),563/256)*Math.sign(e)),fromBase:e=>e.map(e=>Math.pow(Math.abs(e),256/563)*Math.sign(e))}),vt=new E({id:"prophoto-linear",cssId:"--prophoto-rgb-linear",name:"Linear ProPhoto",white:"D50",base:P,toXYZ_M:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ_M:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]}),It=1/512,Bt=new E({id:"prophoto",cssId:"prophoto-rgb",name:"ProPhoto",base:vt,toBase:e=>e.map(e=>{let t=e<0?-1:1,r=e*t;return r<.03125?e/16:t*r**1.8}),fromBase:e=>e.map(e=>{let t=e<0?-1:1,r=e*t;return r>=It?t*r**(1/1.8):16*e})}),Rt=new _({id:"oklch",name:"OkLCh",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:ee,fromBase:H.fromBase,toBase:H.toBase,formats:{oklch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),kt=2*Math.PI,Ct=[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]],_t=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],zt=Number.MAX_VALUE,Wt=.206,Et=(1+Wt)/1.03;function St(e,t){let r=e.length;if(r!==t.length)throw new Error(`Vectors of size ${r} and ${t.length} are not aligned`);let a=0;return e.forEach((e,r)=>{a+=e*t[r]}),a}function $t(e){return.5*(Et*e-Wt+Math.sqrt((Et*e-Wt)*(Et*e-Wt)+.12*Et*e))}function jt(e){return(e**2+Wt*e)/(Et*(e+.03))}function qt(e){let[t,r]=e;return[r/t,r/(1-t)]}function Pt(e,t){let r=n(e,K);return r[0]=r[0]**3,r[1]=r[1]**3,r[2]=r[2]**3,n(r,t,r)}function Ot(e,t,r,a){let n=function(e,t,r,a){let n,o,s,i,l,c,u,h;St(a[0][0],[e,t])>1?([n,o,s,i,l]=a[0][1],[c,u,h]=r[0]):St(a[1][0],[e,t])>1?([n,o,s,i,l]=a[1][1],[c,u,h]=r[1]):([n,o,s,i,l]=a[2][1],[c,u,h]=r[2]);let d=n+o*e+s*t+i*e**2+l*e*t,p=St(K[0].slice(1),[e,t]),f=St(K[1].slice(1),[e,t]),m=St(K[2].slice(1),[e,t]),g=1+d*p,b=1+d*f,M=1+d*m,y=c*g**3+u*b**3+h*M**3,w=c*(3*p*g**2)+u*(3*f*b**2)+h*(3*m*M**2);return d-=y*w/(w**2-.5*y*(c*(6*p**2*g)+u*(6*f**2*b)+h*(6*m**2*M))),d}(e,t,r,a),o=Pt([1,n*e,n*t],r),s=p(1/Math.max(...o),1/3);return[s,s*n]}function At(e,t,r){let[a,n,o]=e,s=Ot(n,o,t,r),i=function(e,t,r,a,n,o,s,i){let l;if(void 0===i&&(i=Ot(e,t,o,s)),(r-n)*i[1]-1*(i[0]-n)<=0)l=i[1]*n/(1*i[0]+i[1]*(n-r));else{l=i[1]*(n-1)/(1*(i[0]-1)+i[1]*(n-r));let a=r-n,s=1,c=St(K[0].slice(1),[e,t]),u=St(K[1].slice(1),[e,t]),h=St(K[2].slice(1),[e,t]),d=a+s*c,p=a+s*u,f=a+s*h,m=n*(1-l)+l*r,g=1*l,b=m+g*c,M=m+g*u,y=m+g*h,w=b**3,x=M**3,v=y**3,I=3*d*b**2,B=3*p*M**2,R=3*f*y**2,k=6*d**2*b,C=6*p**2*M,_=6*f**2*y,z=St(o[0],[w,x,v])-1,W=St(o[0],[I,B,R]),E=W/(W*W-.5*z*St(o[0],[k,C,_])),S=-z*E,$=St(o[1],[w,x,v])-1,j=St(o[1],[I,B,R]),q=j/(j*j-.5*$*St(o[1],[k,C,_])),P=-$*q,O=St(o[2],[w,x,v])-1,A=St(o[2],[I,B,R]),L=A/(A*A-.5*O*St(o[2],[k,C,_])),D=-O*L;S=E>=0?S:zt,P=q>=0?P:zt,D=L>=0?D:zt,l+=Math.min(S,Math.min(P,D))}return l}(n,o,a,0,a,t,r,s),l=qt(s),c=i/Math.min(a*l[0],(1-a)*l[1]),u=function(e,t){return[.11516993+1/(7.4477897+4.1590124*t+e*(1.75198401*t-2.19557347+e*(-2.13704948-10.02301043*t+e*(5.38770819*t-4.24894561+4.69891013*e)))),.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(.6122399*t-.27087943+e*(.00299215-.45399568*t-.14661872*e))))]}(n,o),h=a*u[0],d=(1-a)*u[1],p=.9*c*Math.sqrt(Math.sqrt(1/(1/h**4+1/d**4)));return h=.4*a,d=.8*(1-a),[Math.sqrt(1/(1/h**2+1/d**2)),p,i]}new _({id:"okhsl",name:"Okhsl",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},l:{range:[0,1],name:"Lightness"}},base:ee,gamutSpace:"self",fromBase:e=>function(e,t,r){let a=e[0],n=0,o=$t(a),s=Math.sqrt(e[1]**2+e[2]**2),i=.5+Math.atan2(-e[2],-e[1])/kt;if(0!==o&&1!==o&&0!==s){let o,i,l,c,u=e[1]/s,h=e[2]/s,[d,p,f]=At([a,u,h],t,r),m=.8;s<p?(i=m*d,l=1-i/p,c=s/(i+l*s),n=c*m):(o=p,i=.2*p**2*1.5625/d,l=1-i/(f-p),c=(s-o)/(i+l*(s-o)),n=m+.2*c)}const l=Math.abs(n)<1e-4;return l||0===o||Math.abs(1-o)<1e-7?(i=null,l||(n=0)):i=T(360*i),[i,n,o]}(e,Ct,_t),toBase:e=>function(e,t,r){let[a,n,o]=e,s=jt(o),i=null,l=null;if(a=T(a)/360,0!==s&&1!==s&&0!==n){let e,o,c,u,h=Math.cos(kt*a),d=Math.sin(kt*a),[p,f,m]=At([s,h,d],t,r),g=.8;n<g?(e=1.25*n,o=0,c=g*p,u=1-c/f):(e=5*(n-.8),o=f,c=.2*f**2*1.5625/p,u=1-c/(m-f));let b=o+e*c/(1-u*e);i=b*h,l=b*d}return[s,i,l]}(e,Ct,_t),formats:{color:{id:"--okhsl",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});const Lt=new _({id:"okhsv",name:"Okhsv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},v:{range:[0,1],name:"Value"}},base:ee,gamutSpace:"self",fromBase:e=>function(e,t,r){let a=e[0],n=0,o=$t(a),s=Math.sqrt(e[1]**2+e[2]**2),i=.5+Math.atan2(-e[2],-e[1])/kt;if(0!==a&&1!==a&&0!==s){let i=e[1]/s,l=e[2]/s,c=Ot(i,l,t,r),[u,h]=qt(c),d=.5,f=1-d/u,m=h/(s+a*h),g=m*a,b=m*s,M=jt(g),y=b*M/g,[w,x,v]=Pt([M,i*y,l*y],t),I=p(1/Math.max(Math.max(w,x),Math.max(v,0)),1/3);a/=I,s/=I,s=s*$t(a)/a,a=$t(a),o=a/g,n=(d+h)*b/(h*d+h*f*b)}return i=Math.abs(n)<1e-4||0===o?null:T(360*i),[i,n,o]}(e,Ct,_t),toBase:e=>function(e,t,r){let[a,n,o]=e;a=T(a)/360;let s=jt(o),i=null,l=null;if(0!==s&&0!==n){let e=Math.cos(kt*a),c=Math.sin(kt*a),u=Ot(e,c,t,r),[h,d]=qt(u),f=.5,m=1-f/h,g=1-n*f/(f+d-d*m*n),b=n*d*f/(f+d-d*m*n);s=o*g;let M=o*b,y=jt(g),w=b*y/g,x=jt(s);M=M*x/s,s=x;let[v,I,B]=Pt([y,e*w,c*w],t),R=p(1/Math.max(Math.max(v,I),Math.max(B,0)),1/3);s*=R,M*=R,i=M*e,l=M*c}return[s,i,l]}(e,Ct,_t),formats:{color:{id:"--okhsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});_.register(mt),_.register(ht),_.register(bt),_.register(yt),_.register(N),_.register(H),_.register(ee),_.register(Rt),_.register(gt),_.register(xt),_.register(Bt),_.register(ct),_.register(W),_.register(P),_.register(Lt);const Dt=e=>{var t;return null!=(t=e.xMin)?t:0},Nt=e=>{var t;return null!=(t=e.yMin)?t:0},Tt=e=>e.xMax-Dt(e),Ht=e=>e.yMax-Nt(e);function Ft(e,t){const r=e.length-1,a=Math.max(0,Math.min(r,t*r)),n=Math.floor(a),o=Math.min(n+1,r),s=a-n;return e[n]*(1-s)+e[o]*s}function Xt(e,t){const r=e.length,a=(t%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(2*Math.PI)*r,n=Math.floor(a)%r,o=(n+1)%r,s=a-Math.floor(a);return e[n]*(1-s)+e[o]*s}function Yt(e,t,r){const a=Math.sqrt(e*e+t*t);if(a<1e-10)return[0,0];const n=Math.atan2(t,e),o=1/Math.max(Math.abs(Math.cos(n)),Math.abs(Math.sin(n))),s=Math.min(1,a/o)*Xt(r,n);return[s*Math.cos(n),s*Math.sin(n)]}const Zt={okhsv:{fixedIndex:0,xIndex:1,xMax:1,xStep:.01,yIndex:2,yMax:1,yStep:.01},oklch:{fixedIndex:2,xIndex:1,xMax:.37,xStep:.0037,yIndex:0,yMax:1,yStep:.01,gamutBoundary:"row-scan"},hsl:{fixedIndex:0,xIndex:1,xMax:100,xStep:1,yIndex:2,yMax:100,yStep:1},oklab:{fixedIndex:0,xIndex:1,xMin:-.33,xMax:.33,xStep:.0066,yIndex:2,yMin:-.33,yMax:.33,yStep:.0066,gamutBoundary:"polar-scan"},lab:{fixedIndex:0,xIndex:1,xMin:-110,xMax:110,xStep:2.2,yIndex:2,yMin:-110,yMax:110,yStep:2.2,gamutBoundary:"polar-scan"},hwb:{fixedIndex:0,xIndex:1,xMax:100,xStep:1,yIndex:2,yMax:100,yStep:1,gamutBoundary:"diagonal",xInvert:!0,yInvert:!0}};function Jt(e,t,r){return re({spaceId:r,coords:it({spaceId:e,coords:t,alpha:1},r).coords,alpha:null})}function Gt(e){switch(e){case"p3":default:return"p3";case"a98rgb":return"a98rgb";case"rec2020":return"rec2020";case"prophoto-rgb":return"prophoto-rgb"}}self.onmessage=e=>{const{id:t,spaceId:r,fixedValue:a,userSpaceId:n,cssW:o,cssH:s,dpr:i,supportsP3:l,showGamutBoundaries:c}=e.data,u=Zt[r];if(!u)return;const h=l?"p3":"srgb",d=Math.round(o*i),p=Math.round(s*i),f=Math.round(d/4),m=Math.round(p/4);let g,b=u,M=null,y=null;if("row-scan"===u.gamutBoundary){g=Gt(n);try{M=function(e,t,r,a){const n=new Float64Array(128);for(let o=0;o<128;o++){const s=o/127,i=Nt(e)+s*Ht(e),l=[0,0,0];if(l[e.fixedIndex]=r,l[e.yIndex]=i,l[e.xIndex]=0,!Jt(t,l,a)){n[o]=0;continue}let c=0,u=.5;for(let n=0;n<16;n++){const n=(c+u)/2,o=[0,0,0];o[e.fixedIndex]=r,o[e.xIndex]=n,o[e.yIndex]=i,Jt(t,o,a)?c=n:u=n}n[o]=c}return n}(u,r,a,g)}catch{}}else if("polar-scan"===u.gamutBoundary){g=Gt(n);try{y=function(e,t,r,a){const n=new Float64Array(180),o=Tt(e)/2,s=Ht(e)/2,i=1.5*Math.sqrt(o*o+s*s);for(let l=0;l<180;l++){const o=l/180*Math.PI*2,s=Math.cos(o),c=Math.sin(o);let u=0,h=i;for(let n=0;n<16;n++){const n=(u+h)/2,o=[0,0,0];o[e.fixedIndex]=r,o[e.xIndex]=n*s,o[e.yIndex]=n*c,Jt(t,o,a)?u=n:h=n}n[l]=u}return n}(u,r,a,g)}catch{}}const w=function(e,t,r,a,n,o,s,i){const l=new Uint8ClampedArray(a*n*4);for(let c=0;c<n;c++){const u=1-c/(n-1);for(let n=0;n<a;n++){const h=n/(a-1),d=[0,0,0];d[e.fixedIndex]=r;const p=e.xInvert?1-h:h,f=e.yInvert?1-u:u;if(i){const t=2*p-1,r=2*f-1,[a,n]=Yt(t,r,i);d[e.xIndex]=a,d[e.yIndex]=n}else s?(d[e.xIndex]=p*Ft(s,f),d[e.yIndex]=Nt(e)+f*Ht(e)):(d[e.xIndex]=Dt(e)+p*Tt(e),d[e.yIndex]=Nt(e)+f*Ht(e));const[m,g,b]=it({spaceId:t,coords:d,alpha:null},o).coords,M=4*(c*a+n);l[M]=Math.round(255*Math.max(0,Math.min(1,null!=m?m:0))),l[M+1]=Math.round(255*Math.max(0,Math.min(1,null!=g?g:0))),l[M+2]=Math.round(255*Math.max(0,Math.min(1,null!=b?b:0))),l[M+3]=255}}return l}(b,r,a,f,m,h,M,y),x=c&&u.gamutBoundary?function(e,t,r,a,n,o,s,i,l,c){var u;const h=[];if("diagonal"===e.gamutBoundary)return h;const d=null!=(u={a98rgb:[{space:"a98rgb",color:"rgba(255,255,255,0.55)",lineWidth:1.25*s,dash:[6*s,4*s]},{space:"srgb",color:"rgba(255,255,255,0.7)",lineWidth:1.5*s,dash:[]}],"prophoto-rgb":[{space:"prophoto-rgb",color:"rgba(255,255,255,0.55)",lineWidth:1.25*s,dash:[6*s,4*s]},{space:"srgb",color:"rgba(255,255,255,0.7)",lineWidth:1.5*s,dash:[]}],rec2020:[{space:"rec2020",color:"rgba(255,255,255,0.55)",lineWidth:1.25*s,dash:[6*s,4*s]},{space:"srgb",color:"rgba(255,255,255,0.7)",lineWidth:1.5*s,dash:[]}],p3:[{space:"p3",color:"rgba(255,255,255,0.55)",lineWidth:1.25*s,dash:[6*s,4*s]},{space:"srgb",color:"rgba(255,255,255,0.7)",lineWidth:1.5*s,dash:[]}]}[r])?u:[{space:"prophoto-rgb",color:"rgba(255,255,255,0.3)",lineWidth:.75*s,dash:[2*s,3*s]},{space:"rec2020",color:"rgba(255,255,255,0.4)",lineWidth:1*s,dash:[3*s,3*s]},{space:"p3",color:"rgba(255,255,255,0.55)",lineWidth:1.25*s,dash:[6*s,4*s]},{space:"srgb",color:"rgba(255,255,255,0.7)",lineWidth:1.5*s,dash:[]}];if("row-scan"===e.gamutBoundary){const r=100;for(const s of d)if(!i||!l||s.space!==l)try{const l=[];for(let c=0;c<=r;c++){const u=c/r,h=Nt(e)+u*Ht(e),d=[0,0,0];if(d[e.fixedIndex]=a,d[e.yIndex]=h,d[e.xIndex]=0,Jt(t,d,s.space))if(i){const r=Ft(i,u);if(r<=0)continue;let c=0,d=r;for(let n=0;n<10;n++){const r=(c+d)/2,n=[0,0,0];n[e.fixedIndex]=a,n[e.xIndex]=r,n[e.yIndex]=h,Jt(t,n,s.space)?c=r:d=r}const p=c/r*n,f=(1-u)*o;l.push({x:p,y:f})}else{let r=0,i=1;for(let n=0;n<10;n++){const n=(r+i)/2,o=Dt(e)+n*Tt(e),l=[0,0,0];l[e.fixedIndex]=a,l[e.xIndex]=o,l[e.yIndex]=h,Jt(t,l,s.space)?r=n:i=n}const c=r*n,d=(1-u)*o;l.push({x:c,y:d})}}h.push({points:l,closed:!1,color:s.color,lineWidth:s.lineWidth,dash:s.dash})}catch{}}else if("polar-scan"===e.gamutBoundary){const r=180;for(const s of d)if(!c||!l||s.space!==l)try{const i=[];for(let l=0;l<=r;l++){const u=l/r*Math.PI*2,h=Math.cos(u),d=Math.sin(u);if(c){const r=Xt(c,u);if(r<=0)continue;let l=0,p=r;for(let n=0;n<10;n++){const r=(l+p)/2,n=[0,0,0];n[e.fixedIndex]=a,n[e.xIndex]=r*h,n[e.yIndex]=r*d,Jt(t,n,s.space)?l=r:p=r}const f=l/r*(1/Math.max(Math.abs(h),Math.abs(d))),m=(f*h+1)/2*n,g=(1-(f*d+1)/2)*o;i.push({x:m,y:g})}else{let r=0,l=1;for(let n=0;n<10;n++){const n=(r+l)/2,o=n*h*Tt(e)/2,i=n*d*Ht(e)/2,c=[0,0,0];c[e.fixedIndex]=a,c[e.xIndex]=o,c[e.yIndex]=i,Jt(t,c,s.space)?r=n:l=n}const c=r*h*Tt(e)/2,u=r*d*Ht(e)/2,p=(c-Dt(e))/Tt(e),f=(u-Nt(e))/Ht(e),m=p*n,g=(1-f)*o;i.push({x:m,y:g})}}h.push({points:i,closed:!0,color:s.color,lineWidth:s.lineWidth,dash:s.dash})}catch{}}return h}(b,r,n,a,d,p,i,M,g,y):[];self.postMessage({id:t,pixels:w.buffer,W:f,H:m,backingW:d,backingH:p,effConfig:b,chromaLUT:M,polarLUT:y,boundaries:x},[w.buffer])}}();\n';
let blob;
function WorkerWrapper(options) {
  let objURL;
  try {
    if (blob === void 0) blob = typeof self !== "undefined" && self.Blob ? new Blob([code], { type: "text/javascript;charset=utf-8" }) : null;
    objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
    if (!objURL) throw "";
    const worker = new Worker(objURL, { name: options && options.name });
    worker.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(objURL);
    });
    return worker;
  } catch (e2) {
    return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(code), { name: options && options.name });
  } finally {
    objURL && (self.URL || self.webkitURL).revokeObjectURL(objURL);
  }
}
const cfgXMin = (c4) => {
  var _a2;
  return (_a2 = c4.xMin) != null ? _a2 : 0;
};
const cfgYMin = (c4) => {
  var _a2;
  return (_a2 = c4.yMin) != null ? _a2 : 0;
};
const cfgXRange = (c4) => c4.xMax - cfgXMin(c4);
const cfgYRange = (c4) => c4.yMax - cfgYMin(c4);
function lerpLUT(lut, t2) {
  const n2 = lut.length - 1;
  const i2 = Math.max(0, Math.min(n2, t2 * n2));
  const lo = Math.floor(i2);
  const hi = Math.min(lo + 1, n2);
  const f2 = i2 - lo;
  return lut[lo] * (1 - f2) + lut[hi] * f2;
}
const AREA_CONFIGS = {
  okhsv: {
    fixedIndex: 0,
    xIndex: 1,
    xMax: 1,
    xStep: 1 / 100,
    yIndex: 2,
    yMax: 1,
    yStep: 1 / 100
  },
  oklch: {
    fixedIndex: 2,
    xIndex: 1,
    xMax: 0.37,
    xStep: 0.37 / 100,
    yIndex: 0,
    yMax: 1,
    yStep: 1 / 100,
    gamutBoundary: "row-scan"
  },
  hsl: {
    fixedIndex: 0,
    xIndex: 1,
    xMax: 100,
    xStep: 1,
    yIndex: 2,
    yMax: 100,
    yStep: 1
  },
  oklab: {
    fixedIndex: 0,
    xIndex: 1,
    xMin: -0.33,
    xMax: 0.33,
    xStep: 0.66 / 100,
    yIndex: 2,
    yMin: -0.33,
    yMax: 0.33,
    yStep: 0.66 / 100,
    gamutBoundary: "polar-scan"
  },
  lab: {
    fixedIndex: 0,
    xIndex: 1,
    xMin: -110,
    xMax: 110,
    xStep: 220 / 100,
    yIndex: 2,
    yMin: -110,
    yMax: 110,
    yStep: 220 / 100,
    gamutBoundary: "polar-scan"
  },
  hwb: {
    fixedIndex: 0,
    xIndex: 1,
    xMax: 100,
    xStep: 1,
    yIndex: 2,
    yMax: 100,
    yStep: 1,
    gamutBoundary: "diagonal",
    xInvert: true,
    yInvert: true
  }
};
const pct = (scale) => (v2) => `${Math.round(v2 * scale)}%`;
const fixed = (digits) => (v2) => {
  const s2 = v2.toFixed(digits);
  return Number(s2) === 0 ? 0 .toFixed(digits) : s2;
};
const AREA_AXES = {
  okhsv: [["Saturation", pct(100)], ["Value", pct(100)]],
  // chroma as a percentage of 0.4, the CSS reference range, matching the C field
  oklch: [["Chroma", pct(250)], ["Lightness", pct(100)]],
  hsl: [["Saturation", pct(1)], ["Lightness", pct(1)]],
  hwb: [["Whiteness", pct(1)], ["Blackness", pct(1)]],
  oklab: [["a", fixed(3)], ["b", fixed(3)]],
  lab: [["a", fixed(0)], ["b", fixed(0)]]
};
function areaValueText(spaceId, x, y2) {
  const axes = AREA_AXES[spaceId];
  if (!axes) return "";
  const [[xName, xFmt], [yName, yFmt]] = axes;
  const fx = Number.isFinite(x) ? x : 0;
  const fy = Number.isFinite(y2) ? y2 : 0;
  return `${xName} ${xFmt(fx)}, ${yName} ${yFmt(fy)}`;
}
const OK_HUE = { okhsv: 0, oklch: 2 };
const lchToOkHue = (h2) => to({ spaceId: "lch", coords: [50, 1, h2], alpha: 1 }, "oklch").coords[2];
const okToLchHue = (h2) => to({ spaceId: "oklch", coords: [0.6, 2e-3, h2], alpha: 1 }, "lch").coords[2];
const getAreaConfig = (color) => {
  if (color) {
    return AREA_CONFIGS[color.spaceId];
  }
};
const supportsP3Canvas = (() => {
  var _a2, _b2;
  try {
    const c4 = document.createElement("canvas");
    c4.width = 1;
    c4.height = 1;
    const ctx = c4.getContext("2d", { colorSpace: "display-p3" });
    return ((_b2 = (_a2 = ctx == null ? void 0 : ctx.getContextAttributes) == null ? void 0 : _a2.call(ctx)) == null ? void 0 : _b2.colorSpace) === "display-p3";
  } catch {
    return false;
  }
})();
function renderAreaGradient(canvas, getColor2, dpr) {
  const cssW = canvas.clientWidth || 320;
  const cssH = canvas.clientHeight || 200;
  const backingW = Math.round(cssW * dpr);
  const backingH = Math.round(cssH * dpr);
  const canvasColorSpace = supportsP3Canvas ? "display-p3" : "srgb";
  const targetSpace = supportsP3Canvas ? "p3" : "srgb";
  const W = Math.round(backingW / 2);
  const H = Math.round(backingH / 2);
  const offscreen = document.createElement("canvas");
  offscreen.width = W;
  offscreen.height = H;
  const offCtx = offscreen.getContext("2d", { colorSpace: canvasColorSpace });
  if (!offCtx) {
    return;
  }
  const img = offCtx.createImageData(W, H);
  const d2 = img.data;
  for (let y2 = 0; y2 < H; y2++) {
    const Y = 1 - y2 / (H - 1);
    for (let x = 0; x < W; x++) {
      const X = x / (W - 1);
      const [r2, g2, b2] = to(getColor2(X, Y), targetSpace).coords;
      const i2 = (y2 * W + x) * 4;
      d2[i2] = Math.round(Math.max(0, Math.min(1, r2 != null ? r2 : 0)) * 255);
      d2[i2 + 1] = Math.round(Math.max(0, Math.min(1, g2 != null ? g2 : 0)) * 255);
      d2[i2 + 2] = Math.round(Math.max(0, Math.min(1, b2 != null ? b2 : 0)) * 255);
      d2[i2 + 3] = 255;
    }
  }
  offCtx.putImageData(img, 0, 0);
  canvas.width = backingW;
  canvas.height = backingH;
  const ctx = canvas.getContext("2d", { colorSpace: canvasColorSpace });
  if (!ctx) {
    return;
  }
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(offscreen, 0, 0, backingW, backingH);
  return ctx;
}
function isInGamut(spaceId, coords, gamutSpace) {
  const converted = to({ spaceId, coords, alpha: 1 }, gamutSpace);
  return inGamut({ spaceId: gamutSpace, coords: converted.coords, alpha: null });
}
function getStretchGamut(userSpaceId) {
  switch (userSpaceId) {
    case "p3":
      return "p3";
    case "a98rgb":
      return "a98rgb";
    case "rec2020":
      return "rec2020";
    case "prophoto-rgb":
      return "prophoto-rgb";
    default:
      return "p3";
  }
}
function computeChromaLUT(config, spaceId, fixedValue, gamutSpace, size) {
  const lut = new Float64Array(size);
  const maxSearch = 0.5;
  for (let i2 = 0; i2 < size; i2++) {
    const yNorm = i2 / (size - 1);
    const yVal = cfgYMin(config) + yNorm * cfgYRange(config);
    const coords = [0, 0, 0];
    coords[config.fixedIndex] = fixedValue;
    coords[config.yIndex] = yVal;
    coords[config.xIndex] = 0;
    if (!isInGamut(spaceId, coords, gamutSpace)) {
      lut[i2] = 0;
      continue;
    }
    let lo = 0, hi = maxSearch;
    for (let j = 0; j < 16; j++) {
      const mid = (lo + hi) / 2;
      const c4 = [0, 0, 0];
      c4[config.fixedIndex] = fixedValue;
      c4[config.xIndex] = mid;
      c4[config.yIndex] = yVal;
      if (isInGamut(spaceId, c4, gamutSpace)) lo = mid;
      else hi = mid;
    }
    lut[i2] = lo;
  }
  return lut;
}
function computePolarLUT(config, spaceId, fixedValue, gamutSpace, size) {
  const lut = new Float64Array(size);
  const halfX = cfgXRange(config) / 2;
  const halfY = cfgYRange(config) / 2;
  const maxSearch = Math.sqrt(halfX * halfX + halfY * halfY) * 1.5;
  for (let i2 = 0; i2 < size; i2++) {
    const angle = i2 / size * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let lo = 0, hi = maxSearch;
    for (let j = 0; j < 16; j++) {
      const mid = (lo + hi) / 2;
      const coords = [0, 0, 0];
      coords[config.fixedIndex] = fixedValue;
      coords[config.xIndex] = mid * dx;
      coords[config.yIndex] = mid * dy;
      if (isInGamut(spaceId, coords, gamutSpace)) lo = mid;
      else hi = mid;
    }
    lut[i2] = lo;
  }
  return lut;
}
function lerpAngleLUT(lut, angle) {
  const n2 = lut.length;
  const a2 = (angle % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const idx = a2 / (Math.PI * 2) * n2;
  const lo = Math.floor(idx) % n2;
  const hi = (lo + 1) % n2;
  const f2 = idx - Math.floor(idx);
  return lut[lo] * (1 - f2) + lut[hi] * f2;
}
function polarStretchToColor(cx, cy, polarLUT) {
  const dist = Math.sqrt(cx * cx + cy * cy);
  if (dist < 1e-10) return [0, 0];
  const angle = Math.atan2(cy, cx);
  const edgeDist = 1 / Math.max(Math.abs(Math.cos(angle)), Math.abs(Math.sin(angle)));
  const t2 = Math.min(1, dist / edgeDist);
  const maxR = lerpAngleLUT(polarLUT, angle);
  const r2 = t2 * maxR;
  return [r2 * Math.cos(angle), r2 * Math.sin(angle)];
}
function colorToPolarStretch(a2, b2, polarLUT) {
  const r2 = Math.sqrt(a2 * a2 + b2 * b2);
  if (r2 < 1e-10) return [0, 0];
  const angle = Math.atan2(b2, a2);
  const maxR = lerpAngleLUT(polarLUT, angle);
  const t2 = maxR > 0 ? Math.min(1, r2 / maxR) : 0;
  const edgeDist = 1 / Math.max(Math.abs(Math.cos(angle)), Math.abs(Math.sin(angle)));
  const canvasDist = t2 * edgeDist;
  return [canvasDist * Math.cos(angle), canvasDist * Math.sin(angle)];
}
function drawBoundaryLine(ctx, points, closed, color, lineWidth, dash) {
  if (points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i2 = 1; i2 < points.length; i2++) {
    ctx.lineTo(points[i2].x, points[i2].y);
  }
  if (closed) ctx.closePath();
  ctx.stroke();
  ctx.restore();
}
function renderGamutBoundaries(ctx, config, spaceId, userSpaceId, fixedValue, dpr, chromaLUT, stretchGamut, polarLUT) {
  var _a2;
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  if (config.gamutBoundary === "diagonal") {
    return;
  }
  const defaultGamuts = [
    { space: "prophoto-rgb", color: "rgba(255,255,255,0.3)", lineWidth: 0.75 * dpr, dash: [2 * dpr, 3 * dpr] },
    { space: "rec2020", color: "rgba(255,255,255,0.4)", lineWidth: 1 * dpr, dash: [3 * dpr, 3 * dpr] },
    { space: "p3", color: "rgba(255,255,255,0.55)", lineWidth: 1.25 * dpr, dash: [6 * dpr, 4 * dpr] },
    { space: "srgb", color: "rgba(255,255,255,0.7)", lineWidth: 1.5 * dpr, dash: [] }
  ];
  const focusedBoundaries = {
    "a98rgb": [
      { space: "a98rgb", color: "rgba(255,255,255,0.55)", lineWidth: 1.25 * dpr, dash: [6 * dpr, 4 * dpr] },
      { space: "srgb", color: "rgba(255,255,255,0.7)", lineWidth: 1.5 * dpr, dash: [] }
    ],
    "prophoto-rgb": [
      { space: "prophoto-rgb", color: "rgba(255,255,255,0.55)", lineWidth: 1.25 * dpr, dash: [6 * dpr, 4 * dpr] },
      { space: "srgb", color: "rgba(255,255,255,0.7)", lineWidth: 1.5 * dpr, dash: [] }
    ],
    "rec2020": [
      { space: "rec2020", color: "rgba(255,255,255,0.55)", lineWidth: 1.25 * dpr, dash: [6 * dpr, 4 * dpr] },
      { space: "srgb", color: "rgba(255,255,255,0.7)", lineWidth: 1.5 * dpr, dash: [] }
    ],
    "p3": [
      { space: "p3", color: "rgba(255,255,255,0.55)", lineWidth: 1.25 * dpr, dash: [6 * dpr, 4 * dpr] },
      { space: "srgb", color: "rgba(255,255,255,0.7)", lineWidth: 1.5 * dpr, dash: [] }
    ]
  };
  const gamuts = (_a2 = focusedBoundaries[userSpaceId]) != null ? _a2 : defaultGamuts;
  if (config.gamutBoundary === "row-scan") {
    const ROWS = 100;
    for (const gamut of gamuts) {
      if (chromaLUT && stretchGamut && gamut.space === stretchGamut) continue;
      try {
        const points = [];
        for (let row = 0; row <= ROWS; row++) {
          const yNorm = row / ROWS;
          const yVal = cfgYMin(config) + yNorm * cfgYRange(config);
          const coords = [0, 0, 0];
          coords[config.fixedIndex] = fixedValue;
          coords[config.yIndex] = yVal;
          coords[config.xIndex] = 0;
          if (!isInGamut(spaceId, coords, gamut.space)) continue;
          if (chromaLUT) {
            const maxChromaOuter = lerpLUT(chromaLUT, yNorm);
            if (maxChromaOuter <= 0) continue;
            let lo = 0, hi = maxChromaOuter;
            for (let i2 = 0; i2 < 10; i2++) {
              const mid = (lo + hi) / 2;
              const c4 = [0, 0, 0];
              c4[config.fixedIndex] = fixedValue;
              c4[config.xIndex] = mid;
              c4[config.yIndex] = yVal;
              if (isInGamut(spaceId, c4, gamut.space)) lo = mid;
              else hi = mid;
            }
            const xCanvas = lo / maxChromaOuter * W;
            const yCanvas = (1 - yNorm) * H;
            points.push({ x: xCanvas, y: yCanvas });
          } else {
            let lo = 0, hi = 1;
            for (let i2 = 0; i2 < 10; i2++) {
              const mid = (lo + hi) / 2;
              const xVal = cfgXMin(config) + mid * cfgXRange(config);
              const c4 = [0, 0, 0];
              c4[config.fixedIndex] = fixedValue;
              c4[config.xIndex] = xVal;
              c4[config.yIndex] = yVal;
              if (isInGamut(spaceId, c4, gamut.space)) lo = mid;
              else hi = mid;
            }
            const xCanvas = lo * W;
            const yCanvas = (1 - yNorm) * H;
            points.push({ x: xCanvas, y: yCanvas });
          }
        }
        drawBoundaryLine(ctx, points, false, gamut.color, gamut.lineWidth, gamut.dash);
      } catch {
      }
    }
  } else if (config.gamutBoundary === "polar-scan") {
    const ANGLES = 180;
    for (const gamut of gamuts) {
      if (polarLUT && stretchGamut && gamut.space === stretchGamut) continue;
      try {
        const points = [];
        for (let i2 = 0; i2 <= ANGLES; i2++) {
          const angle = i2 / ANGLES * Math.PI * 2;
          const dx = Math.cos(angle);
          const dy = Math.sin(angle);
          if (polarLUT) {
            const maxROuter = lerpAngleLUT(polarLUT, angle);
            if (maxROuter <= 0) continue;
            let lo = 0, hi = maxROuter;
            for (let j = 0; j < 10; j++) {
              const mid = (lo + hi) / 2;
              const coords = [0, 0, 0];
              coords[config.fixedIndex] = fixedValue;
              coords[config.xIndex] = mid * dx;
              coords[config.yIndex] = mid * dy;
              if (isInGamut(spaceId, coords, gamut.space)) lo = mid;
              else hi = mid;
            }
            const t2 = lo / maxROuter;
            const edgeDist = 1 / Math.max(Math.abs(dx), Math.abs(dy));
            const canvasDist = t2 * edgeDist;
            const cx = canvasDist * dx;
            const cy = canvasDist * dy;
            const xCanvas = (cx + 1) / 2 * W;
            const yCanvas = (1 - (cy + 1) / 2) * H;
            points.push({ x: xCanvas, y: yCanvas });
          } else {
            let lo = 0, hi = 1;
            for (let j = 0; j < 10; j++) {
              const mid = (lo + hi) / 2;
              const xVal2 = mid * dx * cfgXRange(config) / 2;
              const yVal2 = mid * dy * cfgYRange(config) / 2;
              const coords = [0, 0, 0];
              coords[config.fixedIndex] = fixedValue;
              coords[config.xIndex] = xVal2;
              coords[config.yIndex] = yVal2;
              if (isInGamut(spaceId, coords, gamut.space)) lo = mid;
              else hi = mid;
            }
            const xVal = lo * dx * cfgXRange(config) / 2;
            const yVal = lo * dy * cfgYRange(config) / 2;
            const xNorm = (xVal - cfgXMin(config)) / cfgXRange(config);
            const yNorm = (yVal - cfgYMin(config)) / cfgYRange(config);
            const xCanvas = xNorm * W;
            const yCanvas = (1 - yNorm) * H;
            points.push({ x: xCanvas, y: yCanvas });
          }
        }
        drawBoundaryLine(ctx, points, true, gamut.color, gamut.lineWidth, gamut.dash);
      } catch {
      }
    }
  }
}
class AreaPicker {
  constructor(element, onChange) {
    __privateAdd(this, _AreaPicker_instances);
    __privateAdd(this, _area);
    __privateAdd(this, _controller, new AbortController());
    __privateAdd(this, _color, d$1(null));
    __privateAdd(this, _space, d$1(null));
    __privateAdd(this, _showGamutBoundaries, d$1(true));
    // The color the area last stood on, unrounded. The committed string can't
    // say what hue a gray, black or white was picked from (#000 has none), and
    // in 8 bits a near-gray says the wrong one; see setValue()
    __privateAdd(this, _held, null);
    // store color during drag to prevent jitter from conversions
    __privateAdd(this, _draggingColor, d$1(null));
    __privateAdd(this, _effectiveConfig, d$1(null));
    __privateAdd(this, _chromaLUT, d$1(null));
    __privateAdd(this, _polarLUT, d$1(null));
    __privateAdd(this, _worker, null);
    __privateAdd(this, _renderSeqId, 0);
    __privateAdd(this, _lastRenderedId, 0);
    __privateAdd(this, _workerBusy, false);
    __privateAdd(this, _pendingWorkerMsg, null);
    __privateSet(this, _area, element);
    const canvas = element == null ? void 0 : element.querySelector(".area-canvas");
    if (!element || !canvas) {
      return;
    }
    try {
      __privateSet(this, _worker, new WorkerWrapper());
      let offscreen = null;
      let offCtx = null;
      __privateGet(this, _worker).onmessage = (e2) => {
        const result = e2.data;
        if (result.id < __privateGet(this, _lastRenderedId)) return;
        __privateSet(this, _lastRenderedId, result.id);
        __privateGet(this, _effectiveConfig).value = result.effConfig;
        __privateGet(this, _chromaLUT).value = result.chromaLUT;
        __privateGet(this, _polarLUT).value = result.polarLUT;
        const canvasColorSpace = supportsP3Canvas ? "display-p3" : "srgb";
        if (!offscreen) {
          offscreen = document.createElement("canvas");
          offscreen.width = result.W;
          offscreen.height = result.H;
          offCtx = offscreen.getContext("2d", { colorSpace: canvasColorSpace });
        } else if (offscreen.width !== result.W || offscreen.height !== result.H) {
          offscreen.width = result.W;
          offscreen.height = result.H;
        }
        if (!offCtx) return;
        const img = new ImageData(
          new Uint8ClampedArray(result.pixels),
          result.W,
          result.H,
          supportsP3Canvas ? { colorSpace: "display-p3" } : void 0
        );
        offCtx.putImageData(img, 0, 0);
        if (canvas.width !== result.backingW) canvas.width = result.backingW;
        if (canvas.height !== result.backingH) canvas.height = result.backingH;
        const ctx = canvas.getContext("2d", { colorSpace: canvasColorSpace });
        if (!ctx) return;
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(offscreen, 0, 0, result.backingW, result.backingH);
        for (const b2 of result.boundaries) {
          drawBoundaryLine(ctx, b2.points, b2.closed, b2.color, b2.lineWidth, b2.dash);
        }
        __privateSet(this, _workerBusy, false);
        if (__privateGet(this, _pendingWorkerMsg)) {
          const msg = __privateGet(this, _pendingWorkerMsg);
          __privateSet(this, _pendingWorkerMsg, null);
          __privateSet(this, _workerBusy, true);
          __privateGet(this, _worker).postMessage(msg);
        }
      };
      __privateGet(this, _worker).onerror = () => {
        var _a2;
        __privateSet(this, _workerBusy, false);
        __privateSet(this, _pendingWorkerMsg, null);
        (_a2 = __privateGet(this, _worker)) == null ? void 0 : _a2.terminate();
        __privateSet(this, _worker, null);
      };
    } catch {
      __privateSet(this, _worker, null);
    }
    const handleChange = (newColor, isDragging = false) => {
      const value = __privateMethod(this, _AreaPicker_instances, toValue_fn).call(this, newColor);
      if (value !== null) {
        __privateSet(this, _held, newColor);
        onChange(value, isDragging);
        if (__privateGet(this, _held) === newColor) __privateGet(this, _color).value = newColor;
      }
    };
    const thumb = element.querySelector(".area-thumb");
    let pointerOffset = { x: 0, y: 0 };
    let cachedRect = null;
    const handleMove = (event) => {
      var _a2, _b2, _c2, _d2, _e2;
      const color = (_a2 = __privateGet(this, _draggingColor).value) != null ? _a2 : __privateGet(this, _color).value;
      const config = (_b2 = __privateGet(this, _effectiveConfig).value) != null ? _b2 : getAreaConfig(color);
      if (!color || !config) {
        return;
      }
      const rect = cachedRect != null ? cachedRect : element.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width - pointerOffset.x));
      const y2 = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height - pointerOffset.y));
      const newCoords = [(_c2 = color.coords[0]) != null ? _c2 : 0, (_d2 = color.coords[1]) != null ? _d2 : 0, (_e2 = color.coords[2]) != null ? _e2 : 0];
      const xN = config.xInvert ? 1 - x : x;
      const yN = config.yInvert ? 1 - y2 : y2;
      const chromaLUT = __privateGet(this, _chromaLUT).value;
      const polarLUT = __privateGet(this, _polarLUT).value;
      if (polarLUT) {
        const cx = xN * 2 - 1;
        const cy = yN * 2 - 1;
        const [a2, b2] = polarStretchToColor(cx, cy, polarLUT);
        newCoords[config.xIndex] = a2;
        newCoords[config.yIndex] = b2;
      } else if (chromaLUT) {
        newCoords[config.xIndex] = xN * lerpLUT(chromaLUT, yN);
        newCoords[config.yIndex] = cfgYMin(config) + yN * cfgYRange(config);
      } else {
        newCoords[config.xIndex] = cfgXMin(config) + xN * cfgXRange(config);
        newCoords[config.yIndex] = cfgYMin(config) + yN * cfgYRange(config);
      }
      __privateGet(this, _draggingColor).value = { ...color, coords: newCoords };
      handleChange(__privateGet(this, _draggingColor).value, true);
    };
    const isMac = typeof navigator !== "undefined" && /Mac|iP(hone|od|ad)/.test(navigator.platform);
    let activePointerId = null;
    let activePointerType = "";
    const finishDrag = () => {
      var _a2;
      const pointerId = activePointerId;
      if (pointerId === null) return;
      activePointerId = null;
      if ((_a2 = element.hasPointerCapture) == null ? void 0 : _a2.call(element, pointerId)) {
        element.releasePointerCapture(pointerId);
      }
      const color = __privateGet(this, _draggingColor).value;
      if (color) {
        handleChange(color, false);
      }
      __privateGet(this, _draggingColor).value = null;
      pointerOffset = { x: 0, y: 0 };
      cachedRect = null;
    };
    const endDrag = (event) => {
      if (event.pointerId === activePointerId) finishDrag();
    };
    element.addEventListener(
      "pointerdown",
      (event) => {
        var _a2;
        if (event.button !== 0 || isMac && event.ctrlKey) return;
        if (activePointerId !== null) return;
        try {
          element.setPointerCapture(event.pointerId);
        } catch {
          return;
        }
        activePointerId = event.pointerId;
        activePointerType = event.pointerType;
        cachedRect = element.getBoundingClientRect();
        if (thumb && (event.target === thumb || thumb.contains(event.target))) {
          const rect = element.getBoundingClientRect();
          const thumbRect = thumb.getBoundingClientRect();
          const thumbCenterX = (thumbRect.left + thumbRect.width / 2 - rect.left) / rect.width;
          const thumbCenterY = 1 - (thumbRect.top + thumbRect.height / 2 - rect.top) / rect.height;
          const pointerX = (event.clientX - rect.left) / rect.width;
          const pointerY = 1 - (event.clientY - rect.top) / rect.height;
          pointerOffset = { x: pointerX - thumbCenterX, y: pointerY - thumbCenterY };
          const color = (_a2 = __privateGet(this, _draggingColor).value) != null ? _a2 : __privateGet(this, _color).value;
          if (color) {
            __privateGet(this, _draggingColor).value = { ...color, coords: structuredClone(color.coords) };
          }
        } else {
          pointerOffset = { x: 0, y: 0 };
          handleMove(event);
        }
      },
      { signal: __privateGet(this, _controller).signal }
    );
    element.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerId === activePointerId && __privateGet(this, _draggingColor).value) {
          event.preventDefault();
          handleMove(event);
        }
      },
      { signal: __privateGet(this, _controller).signal }
    );
    const dragEndOptions = { signal: __privateGet(this, _controller).signal };
    element.addEventListener("pointerup", endDrag, dragEndOptions);
    element.addEventListener("pointercancel", endDrag, dragEndOptions);
    element.addEventListener("lostpointercapture", endDrag, dragEndOptions);
    element.addEventListener("contextmenu", () => {
      if (activePointerType === "mouse") finishDrag();
    }, dragEndOptions);
    element.addEventListener(
      "keydown",
      (event) => {
        var _a2, _b2, _c2;
        const color = __privateGet(this, _color).value;
        const config = (_a2 = __privateGet(this, _effectiveConfig).value) != null ? _a2 : getAreaConfig(color);
        if (!color || !config) {
          return;
        }
        let xDelta = 0;
        let yDelta = 0;
        switch (event.key) {
          case "ArrowRight":
            xDelta = 1;
            break;
          case "ArrowLeft":
            xDelta = -1;
            break;
          case "ArrowUp":
            yDelta = 1;
            break;
          case "ArrowDown":
            yDelta = -1;
            break;
          default:
            return;
        }
        event.preventDefault();
        if (event.shiftKey) {
          xDelta *= 10;
          yDelta *= 10;
        }
        const prevX = (_b2 = color.coords[config.xIndex]) != null ? _b2 : 0;
        const prevY = (_c2 = color.coords[config.yIndex]) != null ? _c2 : 0;
        const chromaLUT = __privateGet(this, _chromaLUT).value;
        const polarLUT = __privateGet(this, _polarLUT).value;
        const stepped = (scale) => {
          var _a3, _b3, _c3;
          const effXDelta = (config.xInvert ? -xDelta : xDelta) * scale;
          const effYDelta = (config.yInvert ? -yDelta : yDelta) * scale;
          const newCoords2 = [(_a3 = color.coords[0]) != null ? _a3 : 0, (_b3 = color.coords[1]) != null ? _b3 : 0, (_c3 = color.coords[2]) != null ? _c3 : 0];
          if (polarLUT) {
            const xMaxR = lerpAngleLUT(polarLUT, 0);
            const yMaxR = lerpAngleLUT(polarLUT, Math.PI / 2);
            const xStep = xMaxR / 50;
            const yStep = yMaxR / 50;
            newCoords2[config.xIndex] = prevX + effXDelta * xStep;
            newCoords2[config.yIndex] = prevY + effYDelta * yStep;
          } else if (chromaLUT) {
            const yNorm = (prevY - cfgYMin(config)) / cfgYRange(config);
            const maxChroma = lerpLUT(chromaLUT, yNorm);
            const xStep = maxChroma / 100;
            const xHi = effXDelta > 0 ? Math.max(maxChroma, prevX) : maxChroma;
            newCoords2[config.xIndex] = Math.max(0, Math.min(xHi, prevX + effXDelta * xStep));
            newCoords2[config.yIndex] = Math.max(cfgYMin(config), Math.min(config.yMax, prevY + effYDelta * config.yStep));
          } else {
            newCoords2[config.xIndex] = Math.max(cfgXMin(config), Math.min(config.xMax, prevX + effXDelta * config.xStep));
            newCoords2[config.yIndex] = Math.max(cfgYMin(config), Math.min(config.yMax, prevY + effYDelta * config.yStep));
          }
          return newCoords2;
        };
        const current = __privateMethod(this, _AreaPicker_instances, toValue_fn).call(this, color);
        let newCoords = stepped(1);
        for (let scale = 2; scale <= 100 && __privateMethod(this, _AreaPicker_instances, toValue_fn).call(this, { ...color, coords: newCoords }) === current; scale++) {
          const next = stepped(scale);
          if (next[config.xIndex] === newCoords[config.xIndex] && next[config.yIndex] === newCoords[config.yIndex]) break;
          newCoords = next;
        }
        if (__privateMethod(this, _AreaPicker_instances, toValue_fn).call(this, { ...color, coords: newCoords }) === current) return;
        handleChange({ ...color, coords: newCoords });
      },
      { signal: __privateGet(this, _controller).signal }
    );
    const cleanupDragging = E(() => {
      const isDragging = __privateGet(this, _draggingColor).value != null;
      element.classList.toggle("dragging", isDragging);
      document.body.inert = isDragging;
    });
    let lastValueText = "";
    let lastValueNow = "";
    const cleanupColor = E(() => {
      var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l;
      const color = (_a2 = __privateGet(this, _draggingColor).value) != null ? _a2 : __privateGet(this, _color).value;
      const config = (_b2 = __privateGet(this, _effectiveConfig).value) != null ? _b2 : getAreaConfig(color);
      if (!color || !config) {
        return;
      }
      const chromaLUT = __privateGet(this, _chromaLUT).value;
      const polarLUT = __privateGet(this, _polarLUT).value;
      let x, y2;
      if (polarLUT) {
        const a2 = (_c2 = color.coords[config.xIndex]) != null ? _c2 : 0;
        const b2 = (_d2 = color.coords[config.yIndex]) != null ? _d2 : 0;
        const [cx, cy] = colorToPolarStretch(a2, b2, polarLUT);
        x = (cx + 1) / 2 * 100;
        y2 = (cy + 1) / 2 * 100;
      } else if (chromaLUT) {
        const yNorm = (((_e2 = color.coords[config.yIndex]) != null ? _e2 : 0) - cfgYMin(config)) / cfgYRange(config);
        const maxChroma = lerpLUT(chromaLUT, yNorm);
        x = maxChroma > 0 ? Math.min(100, ((_f = color.coords[config.xIndex]) != null ? _f : 0) / maxChroma * 100) : 0;
        y2 = yNorm * 100;
      } else {
        x = (((_g = color.coords[config.xIndex]) != null ? _g : 0) - cfgXMin(config)) / cfgXRange(config) * 100;
        y2 = (((_h = color.coords[config.yIndex]) != null ? _h : 0) - cfgYMin(config)) / cfgYRange(config) * 100;
      }
      (_i = __privateGet(this, _area)) == null ? void 0 : _i.style.setProperty("--thumb-x", `${config.xInvert ? 100 - x : x}%`);
      (_j = __privateGet(this, _area)) == null ? void 0 : _j.style.setProperty("--thumb-y", `${config.yInvert ? y2 : 100 - y2}%`);
      const valueText = areaValueText(
        color.spaceId,
        (_k = color.coords[config.xIndex]) != null ? _k : 0,
        (_l = color.coords[config.yIndex]) != null ? _l : 0
      );
      const xPos = config.xInvert ? 100 - x : x;
      const valueNow = String(Number.isFinite(xPos) ? Math.round(Math.max(0, Math.min(100, xPos))) : 0);
      if (valueText && valueText !== lastValueText) {
        lastValueText = valueText;
        element.setAttribute("aria-valuetext", valueText);
      }
      if (valueText && valueNow !== lastValueNow) {
        lastValueNow = valueNow;
        element.setAttribute("aria-valuenow", valueNow);
      }
    });
    let animationId = null;
    let pendingHue = null;
    const hue = w(() => {
      var _a2, _b2;
      const color = (_a2 = __privateGet(this, _draggingColor).value) != null ? _a2 : __privateGet(this, _color).value;
      const config = getAreaConfig(color);
      if (!config) {
        return 0;
      }
      return (_b2 = color == null ? void 0 : color.coords[config.fixedIndex]) != null ? _b2 : 0;
    });
    const cleanupHue = E(() => {
      pendingHue = hue.value;
      __privateGet(this, _space).value;
      __privateGet(this, _showGamutBoundaries).value;
      if (animationId === null) {
        animationId = requestAnimationFrame(() => {
          try {
            if (canvas && pendingHue !== null && __privateGet(this, _space).value) {
              const color = __privateGet(this, _color).value;
              const config = getAreaConfig(color);
              if (!color || !config) {
                return;
              }
              const dpr = window.devicePixelRatio || 1;
              const showGamutBoundaries = __privateGet(this, _showGamutBoundaries).value;
              const userSpaceId = config.gamutBoundary ? getColorJSSpaceID(__privateGet(this, _space).value === "hex" ? "srgb" : __privateGet(this, _space).value) : "";
              if (__privateGet(this, _worker)) {
                const msg = {
                  id: ++__privateWrapper(this, _renderSeqId)._,
                  spaceId: color.spaceId,
                  fixedValue: pendingHue != null ? pendingHue : 0,
                  userSpaceId,
                  cssW: canvas.clientWidth || 320,
                  cssH: canvas.clientHeight || 200,
                  dpr,
                  supportsP3: supportsP3Canvas,
                  showGamutBoundaries
                };
                if (__privateGet(this, _workerBusy)) {
                  __privateSet(this, _pendingWorkerMsg, msg);
                } else {
                  __privateSet(this, _workerBusy, true);
                  __privateGet(this, _worker).postMessage(msg);
                }
              } else {
                let effCfg = config;
                let chromaLUT = null;
                let polarLUT = null;
                let stretchGamut;
                if (config.gamutBoundary === "row-scan") {
                  stretchGamut = getStretchGamut(userSpaceId);
                  try {
                    chromaLUT = computeChromaLUT(config, color.spaceId, pendingHue != null ? pendingHue : 0, stretchGamut, 128);
                  } catch {
                  }
                } else if (config.gamutBoundary === "polar-scan") {
                  stretchGamut = getStretchGamut(userSpaceId);
                  try {
                    polarLUT = computePolarLUT(config, color.spaceId, pendingHue != null ? pendingHue : 0, stretchGamut, 180);
                  } catch {
                  }
                }
                __privateGet(this, _effectiveConfig).value = effCfg;
                __privateGet(this, _chromaLUT).value = chromaLUT;
                __privateGet(this, _polarLUT).value = polarLUT;
                const ctx = renderAreaGradient(canvas, (x, y2) => {
                  const coords = [0, 0, 0];
                  coords[effCfg.fixedIndex] = pendingHue != null ? pendingHue : 0;
                  const xN = effCfg.xInvert ? 1 - x : x;
                  const yN = effCfg.yInvert ? 1 - y2 : y2;
                  if (polarLUT) {
                    const cx = xN * 2 - 1;
                    const cy = yN * 2 - 1;
                    const [a2, b2] = polarStretchToColor(cx, cy, polarLUT);
                    coords[effCfg.xIndex] = a2;
                    coords[effCfg.yIndex] = b2;
                  } else if (chromaLUT) {
                    coords[effCfg.xIndex] = xN * lerpLUT(chromaLUT, yN);
                    coords[effCfg.yIndex] = cfgYMin(effCfg) + yN * cfgYRange(effCfg);
                  } else {
                    coords[effCfg.xIndex] = cfgXMin(effCfg) + xN * cfgXRange(effCfg);
                    coords[effCfg.yIndex] = cfgYMin(effCfg) + yN * cfgYRange(effCfg);
                  }
                  return { spaceId: color.spaceId, coords, alpha: null };
                }, dpr);
                if (ctx && config.gamutBoundary && showGamutBoundaries) {
                  renderGamutBoundaries(ctx, effCfg, color.spaceId, userSpaceId, pendingHue != null ? pendingHue : 0, dpr, chromaLUT, stretchGamut, polarLUT);
                }
              }
            }
          } finally {
            animationId = null;
            pendingHue = null;
          }
        });
      }
    });
    __privateGet(this, _controller).signal.addEventListener("abort", () => {
      __privateGet(this, _draggingColor).value = null;
      cleanupDragging();
      cleanupColor();
      cleanupHue();
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    });
  }
  setValue(color, space) {
    __privateGet(this, _space).value = space;
    try {
      let colorObject;
      if (space === "oklch" || space === "lch") {
        colorObject = to(color, "oklch");
      } else if (space === "hsl") {
        colorObject = to(color, "hsl");
      } else if (space === "oklab") {
        colorObject = to(color, "oklab");
      } else if (space === "lab") {
        colorObject = to(color, "lab");
      } else if (space === "hwb") {
        colorObject = to(color, "hwb");
      } else if (isRGBLike(space)) {
        colorObject = to(color, "oklch");
      } else {
        colorObject = to(color, "okhsv");
      }
      const next = {
        spaceId: colorObject.space.id,
        coords: colorObject.coords,
        alpha: colorObject.alpha
      };
      if (space === "lch" && next.coords[2] === null) {
        const { spaceId, coords: [, , hue] } = parse(color);
        if (spaceId === "lch" && hue !== null) next.coords[2] = lchToOkHue(hue);
      }
      __privateMethod(this, _AreaPicker_instances, restoreHeld_fn).call(this, next, color);
      __privateSet(this, _held, next);
      __privateGet(this, _color).value = next;
    } catch {
      __privateGet(this, _color).value = null;
    }
  }
  setShowGamutBoundaries(show) {
    __privateGet(this, _showGamutBoundaries).value = !!show;
  }
  unmount() {
    var _a2;
    __privateGet(this, _controller).abort();
    (_a2 = __privateGet(this, _worker)) == null ? void 0 : _a2.terminate();
    __privateSet(this, _worker, null);
  }
}
_area = new WeakMap();
_controller = new WeakMap();
_color = new WeakMap();
_space = new WeakMap();
_showGamutBoundaries = new WeakMap();
_held = new WeakMap();
_draggingColor = new WeakMap();
_effectiveConfig = new WeakMap();
_chromaLUT = new WeakMap();
_polarLUT = new WeakMap();
_worker = new WeakMap();
_renderSeqId = new WeakMap();
_lastRenderedId = new WeakMap();
_workerBusy = new WeakMap();
_pendingWorkerMsg = new WeakMap();
_AreaPicker_instances = new WeakSet();
// The value an area color commits as: the editing space, gamut mapped,
// at display precision (a drag is a user edit)
toValue_fn = function(newColor) {
  const space = __privateGet(this, _space).peek();
  if (!space) {
    return null;
  }
  const targetSpace = getColorJSSpaceID(
    space === "hex" ? "srgb" : space
  );
  const targetColor = to(newColor, targetSpace, { inGamut: true });
  const hue = newColor.coords[2];
  if (space === "lch" && targetColor.coords[2] === null && hue !== null) {
    targetColor.coords[2] = okToLchHue(hue);
  }
  const serialized = serialize(targetColor, {
    format: space === "hex" ? "hex" : void 0
  });
  return gencolor(space, displayChannels(space, serialized).ch);
};
// The hue and saturation `color` lost on its way through the value string.
// Mostly this is the area's own pick coming back; an edit that only touched
// the alpha counts too
restoreHeld_fn = function(color, value) {
  var _a2;
  const held = __privateGet(this, _held);
  if (!held || !(color.spaceId in OK_HUE)) return;
  if (held.spaceId === color.spaceId) {
    const same = __privateMethod(this, _AreaPicker_instances, toValue_fn).call(this, { ...held, alpha: color.alpha });
    if (same !== null && expandHex(same) === expandHex(value)) {
      color.coords = [...held.coords];
      return;
    }
  }
  const gray = color.coords[OK_HUE[color.spaceId]] === null && Math.abs((_a2 = color.coords[1]) != null ? _a2 : 0) < 1e-6;
  if (gray && held.spaceId in OK_HUE) {
    color.coords[OK_HUE[color.spaceId]] = held.coords[OK_HUE[held.spaceId]];
  }
};
const VIEWPORT_MARGIN = 8;
const GUTTER = 8;
let cachedInsets = null;
function getSafeAreaInsets() {
  if (cachedInsets) return cachedInsets;
  const probe = document.createElement("div");
  probe.style.position = "fixed";
  probe.style.left = "-9999px";
  probe.style.top = "0";
  probe.style.paddingTop = "env(safe-area-inset-top)";
  probe.style.paddingRight = "env(safe-area-inset-right)";
  probe.style.paddingBottom = "env(safe-area-inset-bottom)";
  probe.style.paddingLeft = "env(safe-area-inset-left)";
  document.documentElement.appendChild(probe);
  const computed = getComputedStyle(probe);
  const top = parseFloat(computed.paddingTop) || 0;
  const right = parseFloat(computed.paddingRight) || 0;
  const bottom = parseFloat(computed.paddingBottom) || 0;
  const left = parseFloat(computed.paddingLeft) || 0;
  document.documentElement.removeChild(probe);
  cachedInsets = { top, right, bottom, left };
  return cachedInsets;
}
function getViewportClampRect(insets) {
  var _a2, _b2, _c2, _d2;
  const vw = (_b2 = (_a2 = window.visualViewport) == null ? void 0 : _a2.width) != null ? _b2 : window.innerWidth;
  const vh = (_d2 = (_c2 = window.visualViewport) == null ? void 0 : _c2.height) != null ? _d2 : window.innerHeight;
  const left = insets.left + VIEWPORT_MARGIN;
  const top = insets.top + VIEWPORT_MARGIN;
  const right = vw - insets.right - VIEWPORT_MARGIN;
  const bottom = vh - insets.bottom - VIEWPORT_MARGIN;
  return {
    left,
    top,
    right,
    bottom,
    width: right - left,
    height: bottom - top
  };
}
function computeCandidates(anchor, size) {
  const { width: w2, height: h2 } = size;
  const placements = [
    {
      placement: "top-center",
      left: anchor.left + anchor.width / 2 - w2 / 2,
      top: anchor.top - GUTTER - h2,
      right: 0,
      bottom: 0
    },
    {
      placement: "top-left",
      left: anchor.left,
      top: anchor.top - GUTTER - h2,
      right: 0,
      bottom: 0
    },
    {
      placement: "top-right",
      left: anchor.right - w2,
      top: anchor.top - GUTTER - h2,
      right: 0,
      bottom: 0
    },
    {
      placement: "bottom-center",
      left: anchor.left + anchor.width / 2 - w2 / 2,
      top: anchor.bottom + GUTTER,
      right: 0,
      bottom: 0
    },
    {
      placement: "bottom-left",
      left: anchor.left,
      top: anchor.bottom + GUTTER,
      right: 0,
      bottom: 0
    },
    {
      placement: "bottom-right",
      left: anchor.right - w2,
      top: anchor.bottom + GUTTER,
      right: 0,
      bottom: 0
    },
    {
      placement: "right-start",
      left: anchor.right + GUTTER,
      top: anchor.top,
      right: 0,
      bottom: 0
    },
    {
      placement: "left-start",
      left: anchor.left - GUTTER - w2,
      top: anchor.top,
      right: 0,
      bottom: 0
    }
  ];
  placements.forEach((p2) => {
    p2.right = p2.left + w2;
    p2.bottom = p2.top + h2;
  });
  return placements;
}
function findFirstFitOrMaxArea(candidates, viewport, lastPlacement) {
  if (lastPlacement) {
    const last = candidates.find((c4) => c4.placement === lastPlacement);
    if (last && fitsInside(last, viewport)) {
      return last;
    }
  }
  for (const c4 of candidates) {
    if (fitsInside(c4, viewport)) {
      return c4;
    }
  }
  let best = candidates[0];
  let maxArea = visibleArea(best, viewport);
  for (let i2 = 1; i2 < candidates.length; i2++) {
    const area = visibleArea(candidates[i2], viewport);
    if (area > maxArea) {
      maxArea = area;
      best = candidates[i2];
    }
  }
  return best;
}
function fitsInside(candidate, viewport) {
  return candidate.left >= viewport.left && candidate.top >= viewport.top && candidate.right <= viewport.right && candidate.bottom <= viewport.bottom;
}
function visibleArea(candidate, viewport) {
  const left = Math.max(candidate.left, viewport.left);
  const top = Math.max(candidate.top, viewport.top);
  const right = Math.min(candidate.right, viewport.right);
  const bottom = Math.min(candidate.bottom, viewport.bottom);
  if (right <= left || bottom <= top) return 0;
  return (right - left) * (bottom - top);
}
function getScrollParents(el) {
  const parents = [];
  let current = el.parentElement;
  while (current && current !== document.documentElement) {
    const style = getComputedStyle(current);
    const overflowY = style.overflowY;
    const overflowX = style.overflowX;
    if ((overflowY === "auto" || overflowY === "scroll" || overflowX === "auto" || overflowX === "scroll") && (current.scrollHeight > current.clientHeight || current.scrollWidth > current.clientWidth)) {
      parents.push(current);
    }
    current = current.parentElement;
  }
  if (document.scrollingElement) {
    parents.push(document.scrollingElement);
  }
  return parents;
}
function createTemplate() {
  const template = document.createElement("template");
  template.innerHTML = `
  <button class="trigger" part="trigger" aria-haspopup="dialog" aria-label="Open color picker" title="Open color picker">
    <span class="chip" part="chip"></span>
  </button>
  <div class="input-wrapper">
    <span class="error-message" part="error" role="alert" aria-live="polite"></span>
    <input type="text" class="text-input" part="input" aria-label="Color value" title="Color value" aria-invalid="false" spellcheck="false" />
  </div>
  <div class="panel" popover="auto" part="panel">
    <div class="area-picker" part="area" role="slider" aria-roledescription="2D slider" aria-label="Color area picker" aria-valuemin="0" aria-valuemax="100" tabindex="0">
      <canvas class="area-canvas"></canvas>
      <div class="area-thumb"></div>
    </div>
    <div class="controls" part="controls"></div>
    <div class="preview">
      <div class="tools">
        <div class="copy-wrap">
          <button class="copy-btn">
            <span class="visually-hidden">Copy color</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><title>Copy color</title><path fill="currentColor" d="M5 22q-.825 0-1.413-.588T3 20V6h2v14h11v2H5Zm4-4q-.825 0-1.413-.588T7 16V4q0-.825.588-1.413T9 2h9q.825 0 1.413.588T20 4v12q0 .825-.588 1.413T18 18H9Z"/></svg>
          </button>
          <span class="copy-message" aria-hidden="true">Copied!</span>
          <span class="copy-message-live-region visually-hidden" role="status"></span>
        </div>
        <button class="eyedropper-btn" title="Pick color from screen">
          <span class="visually-hidden">Pick color from screen</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pipette-icon lucide-pipette"><path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"/><path d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"/><path d="m2 22 .414-.414"/></svg>
        </button>
      </div>
      <select class="space" title="Colorspace"></select>
      <input type="text" class="info" part="output" aria-label="Picker color value" title="Edit color value" aria-invalid="false" spellcheck="false" autocomplete="off" autocapitalize="off" enterkeyhint="done" />
      <span class="value-live-region visually-hidden" role="status"></span>
      <span class="gamut" title="Color's gamut" part="gamut"><span class="gamut-track"><span>srgb</span><span>p3</span><span>rec2020</span><span>xyz</span></span></span>
      <div class="contrast-scores">
        <span class="cr-w" title="WCAG 2.1 contrast ratio vs white"></span>
        <span class="cr-b" title="WCAG 2.1 contrast ratio vs black"></span>
      </div>
    </div>
  </div>
  `;
  return template;
}
const styles = ':root{--radius-round: 1e5px;--radius-2: 5px;--radius-3: 1rem}:host{--canvas: Canvas;--canvas-text: CanvasText;--radius-2: .5rem;--radius-3: .75rem;--radius-round: 1e4px;--shadow-elev: #0305081f 0px -1px 2px 0px, #03050821 0px 2px 1px -2px, #03050821 0px 5px 5px -2px, #03050824 0px 10px 10px -2px, #03050826 0px 20px 20px -2px, #0305082b 0px 40px 40px -2px;--shadow-inner: inset 0 0 0 1px color-mix(in oklab, var(--canvas-text), transparent 94%);--checker: repeating-conic-gradient(color-mix(in oklab, var(--canvas-text), transparent 90%) 0% 25%, transparent 0% 50%) 50%/1rem 1rem;--ease: cubic-bezier(.25, 1, .5, 1);--duration-fast: .15s;--duration-normal: .2s;color-scheme:light dark;display:flex;align-items:center;gap:.625rem;position:relative;@media (width < 350px){overflow:hidden}}:host([hidden]){display:none}:host(:disabled){opacity:.5;cursor:not-allowed}:host(:disabled) :is(button.trigger,.text-input){cursor:inherit}button{border:1px solid color-mix(in oklab,var(--canvas-text),var(--canvas) 80%);outline-offset:2px;&.trigger{flex-shrink:0;background:none;padding:0;border:none;display:inline-flex;place-content:center;border-radius:var(--radius-round);cursor:pointer;anchor-name:--trigger;.chip{display:inline-block;inline-size:1.25rem;block-size:1.25rem;border-radius:var(--radius-round);box-shadow:inset 0 0 0 1px color-mix(in oklab,var(--canvas-text),transparent 92%);background:linear-gradient(var(--value) 0 0),var(--checker);forced-color-adjust:none;transition:scale var(--duration-fast) var(--ease)}&:hover .chip{scale:1.1}&:active .chip{scale:.95}}}.input-wrapper{position:relative;display:flex;flex-direction:column;flex:1;min-width:0}.text-input{field-sizing:content;font-family:inherit;padding:1ch 1.5ch;border:1px solid color-mix(in oklab,var(--canvas-text),var(--canvas) 80%);border-radius:var(--radius-2);background:color-mix(in oklab,var(--canvas-text),var(--canvas) 92%);color:var(--canvas-text);box-shadow:var(--shadow-inner);outline-offset:2px;transition:border-color var(--duration-fast) var(--ease),box-shadow var(--duration-fast) var(--ease);&:focus{border-color:color-mix(in oklab,var(--canvas-text),var(--canvas) 50%)}&[aria-invalid=true]{outline-color:red}}.error-message{position:absolute;bottom:-1.5rem;left:0;font-size:.75rem;color:#ef4444;font-weight:500;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity var(--duration-normal) var(--ease)}.error-message:not(:empty){opacity:1}.panel{margin:0;inset:unset;position-area:block-start span-inline-end;max-inline-size:min(92vw,560px);background:var(--canvas);color:var(--canvas-text);box-shadow:var(--shadow-elev);border-radius:var(--radius-3);padding:0;border:none;overflow:hidden;@media (forced-colors: active){border:1px solid transparent}opacity:1;scale:1;transition:opacity var(--duration-normal) var(--ease),scale var(--duration-normal) var(--ease),display var(--duration-normal) allow-discrete,overlay var(--duration-normal) allow-discrete,background-color 1ms}@supports (anchor-name: --a){.panel{position-anchor:--trigger;position-area:block-start span-inline-end;align-self:block-end;justify-self:self-start;margin:0;margin-block-end:12px;position-try-fallbacks:flip-block,flip-inline,flip-block flip-inline;position-try-order:most-block-size;inset:auto;transform-origin:block-end inline-start}}.panel[data-placement]{position-area:none;position-try:none;align-self:auto;justify-self:auto;margin:0}.panel[data-placement^=top]{transform-origin:bottom center}.panel[data-placement^=bottom]{transform-origin:top center}.panel:not(:popover-open){opacity:0;scale:.97}@starting-style{.panel:popover-open{opacity:0;scale:.97}}.area-picker{position:relative;width:100%;aspect-ratio:16 / 9;overflow:hidden;touch-action:none;box-shadow:var(--shadow-inner)}.area-picker:focus-visible{outline-offset:0px}.area-canvas{position:absolute;inset:0;width:100%;height:100%}.area-thumb{position:absolute;box-sizing:border-box;height:calc(1rem + 8px);aspect-ratio:1;margin-left:calc(-.5rem - 4px);margin-top:calc(-.5rem - 4px);border-radius:var(--radius-round);border:4px solid white;box-shadow:0 0 1px 1px #00000040;left:var(--thumb-x, 50%);top:var(--thumb-y, 50%);z-index:1;cursor:grab;transform:scale(.2);transition:transform var(--duration-fast) var(--ease),box-shadow var(--duration-fast) var(--ease),background var(--duration-fast) var(--ease);background:#fff}.area-picker:hover .area-thumb,.area-picker:focus-visible .area-thumb{transform:scale(1);background:none;box-shadow:0 0 1px 1px #00000040,inset 0 1px 2px #00000026}.area-picker.dragging .area-thumb{cursor:grabbing;transform:scale(1);background:none;box-shadow:0 0 1px 1px #00000040,inset 0 1px 2px #00000026}.preview{position:relative;min-inline-size:35ch;container-type:inline-size;display:grid;align-content:end;justify-items:start;padding:.75rem;gap:.375rem;box-shadow:var(--shadow-inner);background:linear-gradient(var(--value) 0 0),var(--checker);forced-color-adjust:none;&:hover .eyedropper-btn,&:focus-within .eyedropper-btn,&:hover .copy-btn,&:focus-within .copy-btn{opacity:.75}.eyedropper-btn[hidden]{display:none}>*:not(:hover){opacity:.9}.tools{position:absolute;top:2px;right:2px;display:flex;align-items:flex-start;gap:0}.copy-wrap{display:flex;flex-direction:column;align-items:flex-end;gap:.25rem}.eyedropper-btn,.copy-btn{color:var(--contrast);background:none;border:1px solid transparent;border-radius:0;padding:5px;cursor:pointer;opacity:0;transition:opacity var(--duration-normal) var(--ease),scale var(--duration-fast) var(--ease);display:inline-flex;align-items:center}.eyedropper-btn:hover,.copy-btn:hover,.eyedropper-btn:focus-visible,.copy-btn:focus-visible{opacity:1;scale:1.1}.eyedropper-btn:active,.copy-btn:active{scale:.9}.eyedropper-btn svg,.copy-btn svg{display:block;width:18px;height:18px}.copy-message{color:var(--contrast);font-size:.8rem;font-weight:500;opacity:0;pointer-events:none;transition:opacity var(--duration-normal) var(--ease),translate var(--duration-normal) var(--ease);white-space:nowrap;translate:0 -4px}.copy-message.show{opacity:1;translate:0 0}.visually-hidden:not(:focus):not(:active){clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}}.space{-webkit-appearance:base-select;-moz-appearance:base-select;appearance:base-select;min-block-size:1lh;line-height:1.1;font-weight:700;margin:0;padding:0;cursor:pointer;color:var(--contrast);background:transparent;border-radius:0;border:none;&::picker-icon{content:"▾";-webkit-appearance:none;transform:scale(1.5) translateY(-.2ex);transition:translate .15s ease}&:hover::picker-icon{translate:0 1px}:is(option,optgroup){color:var(--canvas-text);background-color:var(--canvas)}&::picker(select){background-color:var(--canvas);color:var(--canvas-text)}}.space{font-size:.8125rem;letter-spacing:.01em}.info{font-size:1.25rem;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace;font-variant:tabular-nums;letter-spacing:-.01em;line-height:1.5;display:block;color:var(--contrast);background:transparent;-webkit-appearance:none;-moz-appearance:none;appearance:none;border:none;margin:0;padding:0;inline-size:100%;caret-color:var(--contrast);border-radius:2px;outline:none;&::-moz-selection{background:color-mix(in oklab,var(--contrast),transparent 75%)}&::selection{background:color-mix(in oklab,var(--contrast),transparent 75%)}&:is(:focus-visible,:hover){box-shadow:0 1px color-mix(in oklab,var(--contrast),transparent 50%)}&[aria-invalid=true]{box-shadow:0 1px color-mix(in oklab,red,var(--contrast) 25%)}}:host([colorspace="srgb-linear"]) .info,:host([colorspace="display-p3"]) .info,:host([colorspace="a98-rgb"]) .info,:host([colorspace="rec2020"]) .info,:host([colorspace="prophoto"]) .info,:host([colorspace="xyz"]) .info,:host([colorspace="xyz-d50"]) .info,:host([colorspace="xyz-d65"]) .info{font-size:clamp(.875rem,4.4cqi,1.25rem)}.gamut{font:450 .6875rem/1.1 ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace;letter-spacing:.03em;opacity:.7;display:block;color:var(--contrast);background:transparent;overflow:hidden;height:1lh}.gamut-track{display:flex;flex-direction:column;translate:0 calc(var(--gamut-index, 0) * -1lh);transition:translate var(--duration-normal) var(--ease)}.contrast-scores{position:absolute;bottom:.75rem;right:.75rem;display:flex;gap:.5rem;font:450 .6875rem/1.1 ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace;font-variant:tabular-nums;letter-spacing:.03em;color:var(--contrast);opacity:.7}.cr-w:before,.cr-b:before{content:"";display:inline-block;width:.5em;height:.5em;border-radius:1.5px;margin-right:.25em;vertical-align:.0125em}.cr-w:before{background:#fff;box-shadow:inset 0 0 0 .5px #00000026}.cr-b:before{background:#000;box-shadow:inset 0 0 0 .5px #ffffff26}.controls{display:grid;gap:.5rem;padding:.75rem;.control{display:grid;grid-template-columns:min-content 1fr 4ch;align-items:center;gap:.5rem}.control .num-wrapper{position:relative;display:flex;align-items:center}.control .num-wrapper sup{opacity:.5;font-size:.5em;place-self:start}.control label{font:500 .75rem/1.2 ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace}.control input[type=number]{text-align:end;font-size:.75rem;max-inline-size:4ch;padding:.125rem .25rem;background:transparent;border:1px solid transparent;border-radius:.25rem;outline:none;-moz-appearance:textfield;font-variant:tabular-nums;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,Liberation Mono,monospace;transition:border-color var(--duration-fast) var(--ease),background var(--duration-fast) var(--ease),box-shadow var(--duration-fast) var(--ease);&:hover{background:color-mix(in oklab,var(--canvas-text),var(--canvas) 94%)}&:focus-visible{border-color:color-mix(in oklab,var(--canvas-text),var(--canvas) 60%);background:color-mix(in oklab,var(--canvas-text),var(--canvas) 96%);box-shadow:0 0 0 2px color-mix(in oklab,var(--canvas-text),transparent 92%)}&::-webkit-outer-spin-button,&::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}}.control input[type=range]{width:100%;height:1rem;border-radius:999px;border:1px solid var(--canvas);background:var(--canvas);box-shadow:var(--shadow-inner);-webkit-appearance:none;-moz-appearance:none;appearance:none;forced-color-adjust:none}.control input[type=range].alpha{background:linear-gradient(to right,#0000,#000),var(--checker)}.control input[type=range]::-webkit-slider-thumb{cursor:grab;-webkit-appearance:none;appearance:none;height:calc(1rem + 8px);width:calc(1rem + 8px);border-radius:var(--radius-round);background:#fff;border:4px solid white;box-shadow:0 0 1px 1px #00000040;transform:scale(.2);-webkit-transition:transform .15s ease,box-shadow .15s ease,background .15s ease;transition:transform .15s ease,box-shadow .15s ease,background .15s ease}.control input[type=range]:hover::-webkit-slider-thumb,.control input[type=range]:focus::-webkit-slider-thumb{transform:scale(1);background:none;box-shadow:0 0 1px 1px #00000040,inset 0 1px 2px #00000026}.control input[type=range]:active::-webkit-slider-thumb{cursor:grabbing}.control input[type=range]::-moz-range-thumb{cursor:grab;-moz-appearance:none;appearance:none;height:calc(1rem + 8px);width:calc(1rem + 8px);border-radius:var(--radius-round);background:#fff;border:4px solid white;box-shadow:0 0 1px 1px #00000040;box-sizing:border-box;transform:scale(.2);-moz-transition:transform .15s ease,box-shadow .15s ease,background .15s ease;transition:transform .15s ease,box-shadow .15s ease,background .15s ease}.control input[type=range]:hover::-moz-range-thumb,.control input[type=range]:focus::-moz-range-thumb{transform:scale(1);background:none;box-shadow:0 0 1px 1px #00000040,inset 0 1px 2px #00000026}.control input[type=range]:active::-moz-range-thumb{cursor:grabbing}}@media (prefers-reduced-motion: reduce){:host{--duration-fast: 0ms;--duration-normal: 0ms}.panel{transition:background-color 1ms}}';
const supportsAnchor = (_e = (_d = CSS.supports) == null ? void 0 : _d.call(CSS, "anchor-name: --a")) != null ? _e : false;
const CSS_ANCHOR_GAP = 12;
const DEFAULT_VALUE = "oklch(75% 75% 180)";
const DEFAULT_SPACE = "oklch";
function deepActiveElement() {
  var _a2;
  let el = document.activeElement;
  while ((_a2 = el == null ? void 0 : el.shadowRoot) == null ? void 0 : _a2.activeElement) el = el.shadowRoot.activeElement;
  return el;
}
const ANNOUNCE_DELAY = 600;
const asColorSpace = (value) => COLOR_SPACES.includes(value) ? value : null;
const toColorSpace = (value) => {
  if (typeof value !== "string") return null;
  const v2 = value.trim().toLowerCase();
  return asColorSpace(v2 === "rgb" ? "srgb" : v2);
};
const parseSpaceList = (value) => {
  if (!value) return null;
  const list = [...new Set(value.split(/[\s,]+/).map(toColorSpace).filter((s2) => !!s2))];
  return list.length ? list : null;
};
const SPACE_GROUPS = [
  ["Standard", ["hex", "srgb", "srgb-linear", "hsl", "hwb"]],
  ["HDR", ["display-p3", "a98-rgb"]],
  ["Ultra HDR", ["lab", "lch", "oklch", "oklab", "rec2020", "prophoto", "xyz", "xyz-d50", "xyz-d65"]]
];
const spaceOption = (space) => `<option value="${space}">${space === "srgb" ? "rgb" : space}</option>`;
const LABEL_SKIP = 'color-input, input, select, textarea, button, datalist, output, [hidden], [aria-hidden="true"], script, style';
const labelText = (label) => {
  const walker = document.createTreeWalker(label, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (n2) => n2 instanceof Element && n2.matches(LABEL_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  let text = "";
  while (walker.nextNode()) if (walker.currentNode.nodeType === Node.TEXT_NODE) text += walker.currentNode.nodeValue;
  return text;
};
const sheet = new CSSStyleSheet();
if (typeof sheet.replaceSync === "function") {
  sheet.replaceSync(styles);
}
class ColorInput extends HTMLElement {
  constructor() {
    super();
    __privateAdd(this, _ColorInput_instances);
    // ──────────────────────────────────────────────────────────────────────────────
    // State: Reactive signals (Preact Signals Core)
    // ──────────────────────────────────────────────────────────────────────────────
    __privateAdd(this, _value, d$1(DEFAULT_VALUE));
    // The value a run of space switches started from. Only reused while the
    // value is still the one the last switch produced (`shown`); any edit makes
    // it stale
    __privateAdd(this, _switchOrigin, null);
    __privateAdd(this, _space2, d$1(DEFAULT_SPACE));
    __privateAdd(this, _theme, d$1("auto"));
    __privateAdd(this, _open, d$1(false));
    __privateAdd(this, _anchor, d$1(null));
    __privateAdd(this, _error, d$1(null));
    __privateAdd(this, _noAlpha, d$1(false));
    // Hex the picker writes stays 6/8 digits (#ffffff, never #fff)
    __privateAdd(this, _noHexShorten, d$1(false));
    __privateAdd(this, _showGamutBoundaries2, d$1(true));
    // The opaque surface the preview paints the color on (the panel's Canvas).
    // Translucent colors are composited over it before picking text contrast
    __privateAdd(this, _backdrop, d$1("white"));
    __privateAdd(this, _contrast, w(() => contrastColor(__privateGet(this, _value).value, __privateGet(this, _backdrop).value)));
    __privateAdd(this, _schemeQuery, null);
    __privateAdd(this, _onSchemeChange, () => __privateMethod(this, _ColorInput_instances, resolveBackdrop_fn).call(this));
    __privateAdd(this, _gamut, w(() => detectGamut(__privateGet(this, _value).value)));
    __privateAdd(this, _previewEffectCleanup, null);
    __privateAdd(this, _colorSchemeEffectCleanup, null);
    __privateAdd(this, _errorEffectCleanup, null);
    __privateAdd(this, _controlsEffectCleanup, null);
    __privateAdd(this, _controlsUpdate, null);
    __privateAdd(this, _cancelPendingApply, null);
    __privateAdd(this, _areaPickerEffectCleanup, null);
    __privateAdd(this, _formValueEffectCleanup, null);
    __privateAdd(this, _areaPickerGamutBoundariesEffectCleanup, null);
    __privateAdd(this, _areaPicker);
    __privateAdd(this, _programmaticUpdate, false);
    // `colorspace` as set before the first connect. Markup and frameworks hand
    // over attributes and properties in any order, so a `value` that comes after
    // it must not win; connectedCallback applies it once everything has arrived
    __privateAdd(this, _authoredSpace, null);
    // Whether the editing space was chosen (the menu, a typed color, the
    // `colorspace` attribute or property), which ends `initial-colorspace`
    __privateAdd(this, _spacePicked, false);
    // ──────────────────────────────────────────────────────────────────────────────
    // Form-associated API, mirroring <input>
    // ──────────────────────────────────────────────────────────────────────────────
    __privateAdd(this, _internals, null);
    // What a form reset restores: the color (and editing space) the element was
    // first connected with. The `value` attribute can't serve as the default the
    // way it does for <input>, because the component reflects every edit into it.
    // `picked`: whether it was a chosen space, or one `initial-colorspace` decides
    __privateAdd(this, _defaultState, null);
    __privateAdd(this, _disabled, false);
    __privateAdd(this, _pendingRestore, null);
    // The focusable parts live in shadow DOM, so a <label> naming the host
    // doesn't reach them; carry its text (or the host's aria-label) inward
    __privateAdd(this, _labelObserver, null);
    __privateAdd(this, _observedLabels, []);
    // ──────────────────────────────────────────────────────────────────────────────
    // DOM references
    // ──────────────────────────────────────────────────────────────────────────────
    __privateAdd(this, _root);
    __privateAdd(this, _panel);
    __privateAdd(this, _controls);
    __privateAdd(this, _spaceSelect);
    __privateAdd(this, _infoInput);
    // Widest text each value token has had during the live drag, or null when
    // no drag is live. See #heldDisplay()
    __privateAdd(this, _heldSlots, null);
    __privateAdd(this, _chip);
    __privateAdd(this, _internalTrigger);
    __privateAdd(this, _textInput);
    __privateAdd(this, _errorMessage);
    __privateAdd(this, _lastInvoker, null);
    // Where focus was when the popover opened, and whether Escape is closing
    // it: Escape returns focus there (see the panel's toggle listener)
    __privateAdd(this, _focusBeforeOpen, null);
    __privateAdd(this, _escapeAt, -Infinity);
    // While an editable color-string field has focus, reactive effects must not
    // rewrite its text out from under the user's caret (re-sync happens on blur)
    __privateAdd(this, _editingField, null);
    // The color as it stood when the footer field took focus, so Escape can undo
    // the whole edit — commits are live, so the text alone isn't enough to revert
    __privateAdd(this, _editStart, null);
    __privateAdd(this, _valueLiveRegion);
    __privateAdd(this, _announceTimeout, null);
    // Suppresses the announcement of the value the component loads with
    __privateAdd(this, _announceReady, false);
    // Listeners added on connect: aborted on disconnect, so a moved element
    // (appendChild elsewhere) doesn't stack a second copy of each one
    __privateAdd(this, _connection, null);
    // A ::part(panel) or --canvas change from page CSS (a class-toggled dark
    // mode) never touches the theme attribute; the panel's 1ms background-color
    // transition reports it here so the text contrast doesn't go stale
    __privateAdd(this, _onPanelTransition, (ev) => {
      if (ev.target === __privateGet(this, _panel) && ev.propertyName === "background-color") __privateMethod(this, _ColorInput_instances, resolveBackdrop_fn).call(this);
    });
    // Point the value/colorspace attributes back at the color in use after the
    // `colorspaces` list moved it. Not during upgrade: a setAttribute from inside
    // attributeChangedCallback makes Chromium and Firefox drain the attribute
    // callbacks still queued for this element while #programmaticUpdate is set,
    // so the authored value/colorspace would be skipped. connectedCallback
    // writes them back once every attribute has been seen
    __privateAdd(this, _attrsStale, false);
    // ──────────────────────────────────────────────────────────────────────────────
    // Positioning system
    // ──────────────────────────────────────────────────────────────────────────────
    __privateAdd(this, _lastPlacement, null);
    __privateAdd(this, _lastPanelSize, null);
    __privateAdd(this, _cleanup, []);
    // The anchor those cleanups observe
    __privateAdd(this, _followed, null);
    __privateAdd(this, _rafId, null);
    __privateSet(this, _root, this.attachShadow({ mode: "open" }));
    if ("adoptedStyleSheets" in __privateGet(this, _root) && typeof sheet.replaceSync === "function") {
      __privateGet(this, _root).adoptedStyleSheets = [sheet];
    } else {
      const styleEl = document.createElement("style");
      styleEl.textContent = styles;
      __privateGet(this, _root).appendChild(styleEl);
    }
    const template = createTemplate();
    __privateGet(this, _root).appendChild(template.content.cloneNode(true));
    try {
      __privateSet(this, _internals, this.attachInternals());
    } catch {
    }
    this.addEventListener("click", (ev) => {
      var _a2;
      if (ev.composedPath()[0] !== this || __privateGet(this, _disabled)) return;
      if (__privateMethod(this, _ColorInput_instances, isInlinePickerVisible_fn).call(this)) {
        this.focus();
        return;
      }
      (_a2 = __privateGet(this, _internalTrigger)) == null ? void 0 : _a2.focus({ preventScroll: true });
      this.show(__privateGet(this, _internalTrigger));
    });
    this.addEventListener("focusin", () => __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this));
  }
  static get observedAttributes() {
    return ["value", "colorspace", "theme", "no-alpha", "no-gamut-boundaries", "no-hex-shorten", "initial-colorspace", "colorspaces", "aria-label"];
  }
  get value() {
    return __privateGet(this, _value).value;
  }
  set value(v2) {
    if (typeof v2 !== "string" || !v2) return;
    try {
      const prevSpace = __privateGet(this, _space2).value;
      const fitted = __privateMethod(this, _ColorInput_instances, placeColor_fn).call(this, v2);
      const nextSpace = fitted.space;
      if (fitted.value === __privateGet(this, _value).value && nextSpace === prevSpace) return;
      __privateGet(this, _space2).value = nextSpace;
      __privateGet(this, _value).value = fitted.value;
      __privateSet(this, _programmaticUpdate, true);
      this.setAttribute("value", fitted.value);
      this.setAttribute("colorspace", __privateGet(this, _space2).value);
      __privateSet(this, _programmaticUpdate, false);
      __privateMethod(this, _ColorInput_instances, syncPanel_fn).call(this, __privateGet(this, _space2).value !== prevSpace);
      __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this);
    } catch {
    }
  }
  get colorspace() {
    return __privateGet(this, _space2).value;
  }
  set colorspace(s2) {
    __privateMethod(this, _ColorInput_instances, setSpace_fn).call(this, s2);
  }
  get theme() {
    return __privateGet(this, _theme).value;
  }
  set theme(t2) {
    const next = t2 === "light" || t2 === "dark" ? t2 : "auto";
    __privateGet(this, _theme).value = next;
    if (next === "auto") this.removeAttribute("theme");
    else this.setAttribute("theme", next);
  }
  get noAlpha() {
    return __privateGet(this, _noAlpha).value;
  }
  set noAlpha(v2) {
    __privateGet(this, _noAlpha).value = !!v2;
    if (v2) this.setAttribute("no-alpha", "");
    else this.removeAttribute("no-alpha");
  }
  get noHexShorten() {
    return __privateGet(this, _noHexShorten).value;
  }
  set noHexShorten(v2) {
    __privateGet(this, _noHexShorten).value = !!v2;
    if (v2) this.setAttribute("no-hex-shorten", "");
    else this.removeAttribute("no-hex-shorten");
  }
  get showGamutBoundaries() {
    return __privateGet(this, _showGamutBoundaries2).value;
  }
  set showGamutBoundaries(v2) {
    __privateGet(this, _showGamutBoundaries2).value = !!v2;
    if (v2) this.removeAttribute("no-gamut-boundaries");
    else this.setAttribute("no-gamut-boundaries", "");
  }
  get gamut() {
    return __privateGet(this, _gamut).value;
  }
  get contrastColor() {
    return __privateGet(this, _contrast).value;
  }
  /**
   * The current color's channels as numbers, in the editing space or any
   * supported space: `getCoords('srgb').coords.map(c => c * 255)` is 8-bit RGB.
   * Throws a RangeError for a space the picker doesn't support.
   */
  getCoords(space = __privateGet(this, _space2).value) {
    const target = toColorSpace(space);
    if (!target) throw new RangeError(`Unsupported color space: ${space}`);
    return colorCoords(__privateGet(this, _value).value, target);
  }
  /**
   * The space colors open in, whatever format they're written in, until
   * another one is picked. Reflects `initial-colorspace`; null when unset.
   */
  get initialColorspace() {
    return toColorSpace(this.getAttribute("initial-colorspace"));
  }
  set initialColorspace(s2) {
    const next = toColorSpace(s2);
    if (next) this.setAttribute("initial-colorspace", next);
    else this.removeAttribute("initial-colorspace");
  }
  /**
   * The spaces the colorspace menu offers, in menu order (every supported
   * space when the `colorspaces` attribute is unset). Set an array or a
   * space/comma-separated string; null or an empty list restores them all.
   */
  get colorspaces() {
    var _a2;
    return (_a2 = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this)) != null ? _a2 : [...COLOR_SPACES];
  }
  set colorspaces(v2) {
    const list = parseSpaceList(Array.isArray(v2) ? v2.join(" ") : typeof v2 === "string" ? v2 : null);
    if (list) this.setAttribute("colorspaces", list.join(" "));
    else this.removeAttribute("colorspaces");
  }
  get form() {
    var _a2, _b2;
    return (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.form) != null ? _b2 : null;
  }
  get labels() {
    var _a2, _b2;
    return (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.labels) != null ? _b2 : document.querySelectorAll(":not(*)");
  }
  get name() {
    var _a2;
    return (_a2 = this.getAttribute("name")) != null ? _a2 : "";
  }
  set name(v2) {
    this.setAttribute("name", v2);
  }
  get disabled() {
    return this.hasAttribute("disabled");
  }
  set disabled(v2) {
    this.toggleAttribute("disabled", !!v2);
  }
  get defaultValue() {
    var _a2, _b2, _c2;
    return (_c2 = (_b2 = (_a2 = __privateGet(this, _defaultState)) == null ? void 0 : _a2.value) != null ? _b2 : this.getAttribute("value")) != null ? _c2 : DEFAULT_VALUE;
  }
  set defaultValue(v2) {
    var _a2;
    if (typeof v2 !== "string" || !v2) return;
    try {
      __privateSet(this, _defaultState, { value: v2, space: __privateMethod(this, _ColorInput_instances, detectSpace_fn).call(this, v2, parse(v2).spaceId), picked: (_a2 = __privateGet(this, _defaultState)) == null ? void 0 : _a2.picked });
    } catch {
    }
  }
  get validity() {
    var _a2;
    return (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.validity;
  }
  get validationMessage() {
    var _a2, _b2;
    return (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.validationMessage) != null ? _b2 : "";
  }
  get willValidate() {
    var _a2, _b2;
    return (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.willValidate) != null ? _b2 : false;
  }
  checkValidity() {
    var _a2, _b2, _c2;
    return (_c2 = (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.checkValidity) == null ? void 0 : _b2.call(_a2)) != null ? _c2 : true;
  }
  reportValidity() {
    var _a2, _b2, _c2;
    return (_c2 = (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.reportValidity) == null ? void 0 : _b2.call(_a2)) != null ? _c2 : true;
  }
  // Called by the browser when `disabled` toggles on this element or on an
  // ancestor <fieldset>. Disabled controls are left out of form submission.
  formDisabledCallback(disabled) {
    __privateSet(this, _disabled, disabled);
    const trigger = __privateGet(this, _root).querySelector("button.trigger");
    const text = __privateGet(this, _root).querySelector(".text-input");
    const panel = __privateGet(this, _root).querySelector(".panel");
    if (trigger) trigger.disabled = disabled;
    if (text) text.disabled = disabled;
    if (panel) panel.inert = disabled;
    if (disabled) this.close();
  }
  formResetCallback() {
    const start = __privateGet(this, _defaultState);
    if (!start) return;
    __privateSet(this, _spacePicked, !!start.picked);
    const space = !start.picked && __privateMethod(this, _ColorInput_instances, initialSpace_fn).call(this) || start.space;
    if (start.value === __privateGet(this, _value).value && space === __privateGet(this, _space2).value) return;
    __privateMethod(this, _ColorInput_instances, restoreColor_fn).call(this, start.value, space);
  }
  // Session history (back/forward, reload) and autofill hand back either the
  // state recorded by setFormValue() or a bare color string
  formStateRestoreCallback(state) {
    if (typeof state !== "string") return;
    if (!__privateGet(this, _defaultState)) {
      __privateSet(this, _pendingRestore, state);
      return;
    }
    let value = state;
    let space = null;
    try {
      const saved = JSON.parse(state);
      if (saved && typeof saved.value === "string") {
        value = saved.value;
        space = asColorSpace(saved.colorspace);
      }
    } catch {
    }
    try {
      if (space) {
        parse(value);
        if (__privateMethod(this, _ColorInput_instances, initialSpace_fn).call(this)) __privateMethod(this, _ColorInput_instances, pickSpace_fn).call(this, space);
      } else ({ value, space } = __privateMethod(this, _ColorInput_instances, placeColor_fn).call(this, value));
    } catch {
      return;
    }
    __privateMethod(this, _ColorInput_instances, restoreColor_fn).call(this, value, space, { silent: true });
  }
  show(anchor) {
    var _a2, _b2;
    if (__privateGet(this, _disabled)) return;
    if (anchor) __privateGet(this, _anchor).value = anchor;
    (_b2 = (_a2 = __privateGet(this, _panel)) == null ? void 0 : _a2.showPopover) == null ? void 0 : _b2.call(_a2);
    __privateMethod(this, _ColorInput_instances, startReposition_fn).call(this);
  }
  close() {
    var _a2, _b2;
    (_b2 = (_a2 = __privateGet(this, _panel)) == null ? void 0 : _a2.hidePopover) == null ? void 0 : _b2.call(_a2);
    __privateMethod(this, _ColorInput_instances, stopReposition_fn).call(this);
  }
  showPicker() {
    this.show();
  }
  setAnchor(el) {
    __privateGet(this, _anchor).value = el;
  }
  set setColor(v2) {
    this.value = v2;
  }
  set setAnchorElement(el) {
    this.setAnchor(el);
  }
  // Delegate focus to the text input (replaces delegatesFocus behavior
  // without the sticky side-effect of auto-focusing on every click)
  focus(options) {
    var _a2, _b2;
    (_b2 = (_a2 = __privateGet(this, _textInput)) != null ? _a2 : __privateGet(this, _internalTrigger)) == null ? void 0 : _b2.focus(options);
  }
  connectedCallback() {
    var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k;
    (_a2 = __privateGet(this, _connection)) == null ? void 0 : _a2.abort();
    __privateSet(this, _connection, new AbortController());
    const signal2 = __privateGet(this, _connection).signal;
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "initialColorspace");
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "colorspace");
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "value");
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "name");
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "disabled");
    __privateMethod(this, _ColorInput_instances, upgradeProperty_fn).call(this, "defaultValue");
    const btn = __privateGet(this, _root).querySelector("button.trigger");
    __privateSet(this, _internalTrigger, btn != null ? btn : void 0);
    __privateSet(this, _panel, __privateGet(this, _root).querySelector(".panel"));
    __privateSet(this, _controls, __privateGet(this, _root).querySelector(".controls"));
    __privateSet(this, _spaceSelect, __privateGet(this, _root).querySelector(".space"));
    __privateSet(this, _infoInput, __privateGet(this, _root).querySelector("input.info"));
    __privateSet(this, _valueLiveRegion, __privateGet(this, _root).querySelector(".value-live-region"));
    __privateSet(this, _chip, __privateGet(this, _root).querySelector(".chip"));
    __privateSet(this, _textInput, __privateGet(this, _root).querySelector(".text-input"));
    __privateSet(this, _errorMessage, __privateGet(this, _root).querySelector(".error-message"));
    const areaPickerEl = __privateGet(this, _root).querySelector(".area-picker");
    if (areaPickerEl && getComputedStyle(areaPickerEl).display !== "none") {
      __privateSet(this, _areaPicker, new AreaPicker(areaPickerEl, (picked, isDragging) => {
        const color = __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, picked);
        const edited = color !== __privateGet(this, _value).value;
        __privateGet(this, _value).value = color;
        __privateSet(this, _programmaticUpdate, true);
        this.setAttribute("value", color);
        __privateSet(this, _programmaticUpdate, false);
        __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
        __privateMethod(this, _ColorInput_instances, updateControls_fn).call(this);
      }));
      __privateSet(this, _areaPickerEffectCleanup, E(() => {
        var _a3;
        const v2 = __privateGet(this, _value).value;
        const space = __privateGet(this, _space2).value;
        (_a3 = __privateGet(this, _areaPicker)) == null ? void 0 : _a3.setValue(v2, space);
      }));
      __privateSet(this, _areaPickerGamutBoundariesEffectCleanup, E(() => {
        var _a3;
        (_a3 = __privateGet(this, _areaPicker)) == null ? void 0 : _a3.setShowGamutBoundaries(__privateGet(this, _showGamutBoundaries2).value);
      }));
    }
    const eyedropperBtn = __privateGet(this, _root).querySelector("button.eyedropper-btn");
    if (eyedropperBtn) {
      if ("EyeDropper" in window) {
        eyedropperBtn.addEventListener("click", async () => {
          var _a3;
          try {
            const eyeDropper = new window.EyeDropper();
            const result = await eyeDropper.open();
            if (result && result.sRGBHex) {
              const color = __privateMethod(this, _ColorInput_instances, convertTo_fn).call(this, result.sRGBHex, __privateGet(this, _space2).value);
              (_a3 = __privateGet(this, _cancelPendingApply)) == null ? void 0 : _a3.call(this);
              const edited = color !== __privateGet(this, _value).value;
              __privateGet(this, _value).value = color;
              __privateSet(this, _programmaticUpdate, true);
              this.setAttribute("value", color);
              __privateSet(this, _programmaticUpdate, false);
              __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
              __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
            }
          } catch {
          }
        }, { signal: signal2 });
      } else {
        eyedropperBtn.hidden = true;
      }
    }
    const copyBtn = __privateGet(this, _root).querySelector("button.copy-btn");
    const copyMessage = __privateGet(this, _root).querySelector(".copy-message");
    const copyMessageLiveRegion = __privateGet(this, _root).querySelector(".copy-message-live-region");
    if (copyBtn && copyMessage && copyMessageLiveRegion) {
      let copyTimeout = null;
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(__privateGet(this, _value).value);
          copyMessage.classList.add("show");
          copyMessageLiveRegion.innerText = copyMessage.innerText;
          if (copyTimeout !== null) clearTimeout(copyTimeout);
          copyTimeout = window.setTimeout(() => {
            copyMessage.classList.remove("show");
            copyMessageLiveRegion.innerText = "";
            copyTimeout = null;
          }, 3e3);
        } catch {
        }
      }, { signal: signal2 });
    }
    __privateMethod(this, _ColorInput_instances, renderSpaceOptions_fn).call(this);
    if (btn) btn.addEventListener("click", () => {
      if (__privateMethod(this, _ColorInput_instances, isInlinePickerVisible_fn).call(this)) return;
      this.show(btn);
    }, { signal: signal2 });
    if (__privateGet(this, _textInput)) {
      __privateGet(this, _textInput).value = __privateGet(this, _value).value;
      __privateGet(this, _textInput).addEventListener("focus", () => {
        __privateSet(this, _editingField, __privateGet(this, _textInput));
      }, { signal: signal2 });
      __privateGet(this, _textInput).addEventListener("blur", () => {
        __privateSet(this, _editingField, null);
        __privateGet(this, _textInput).value = __privateGet(this, _value).value;
        __privateGet(this, _error).value = null;
      }, { signal: signal2 });
      __privateGet(this, _textInput).addEventListener("input", () => {
        const ok = __privateMethod(this, _ColorInput_instances, validateAndSetColor_fn).call(this, __privateGet(this, _textInput).value);
        __privateGet(this, _error).value = ok ? null : "Invalid color format";
      }, { signal: signal2 });
    }
    (_b2 = __privateGet(this, _panel)) == null ? void 0 : _b2.addEventListener("pointerdown", (ev) => {
      var _a3;
      const t2 = ev.target;
      if (!((_a3 = t2 == null ? void 0 : t2.closest) == null ? void 0 : _a3.call(t2, '.area-picker, input[type="range"]'))) return;
      __privateSet(this, _heldSlots, []);
      const release = () => {
        window.removeEventListener("pointerup", release, true);
        window.removeEventListener("pointercancel", release, true);
        __privateSet(this, _heldSlots, null);
        if (__privateGet(this, _infoInput) && __privateGet(this, _editingField) !== __privateGet(this, _infoInput)) __privateGet(this, _infoInput).value = __privateGet(this, _value).value;
      };
      window.addEventListener("pointerup", release, { capture: true, signal: signal2 });
      window.addEventListener("pointercancel", release, { capture: true, signal: signal2 });
    }, { signal: signal2 });
    if (__privateGet(this, _infoInput)) {
      __privateGet(this, _infoInput).value = __privateGet(this, _value).value;
      const setInvalid = (invalid) => __privateGet(this, _infoInput).setAttribute("aria-invalid", String(invalid));
      let focusingClick = false;
      let downX = 0;
      let downY = 0;
      __privateGet(this, _infoInput).addEventListener("pointerdown", (ev) => {
        focusingClick = __privateGet(this, _editingField) !== __privateGet(this, _infoInput);
        downX = ev.clientX;
        downY = ev.clientY;
      }, { signal: signal2 });
      __privateGet(this, _infoInput).addEventListener("mouseup", (ev) => {
        const dragged = Math.abs(ev.clientX - downX) > 3 || Math.abs(ev.clientY - downY) > 3;
        if (focusingClick && !dragged) ev.preventDefault();
        focusingClick = false;
      }, { signal: signal2 });
      __privateGet(this, _infoInput).addEventListener("focus", () => {
        __privateSet(this, _editingField, __privateGet(this, _infoInput));
        __privateSet(this, _editStart, { value: __privateGet(this, _value).value, space: __privateGet(this, _space2).value, picked: __privateGet(this, _spacePicked) });
        __privateGet(this, _infoInput).select();
      }, { signal: signal2 });
      __privateGet(this, _infoInput).addEventListener("blur", () => {
        __privateSet(this, _editingField, null);
        __privateSet(this, _editStart, null);
        __privateGet(this, _infoInput).value = __privateGet(this, _value).value;
        setInvalid(false);
      }, { signal: signal2 });
      __privateGet(this, _infoInput).addEventListener("input", () => {
        setInvalid(!__privateMethod(this, _ColorInput_instances, validateAndSetColor_fn).call(this, __privateGet(this, _infoInput).value));
      }, { signal: signal2 });
      __privateGet(this, _infoInput).addEventListener("keydown", (ev) => {
        const info = __privateGet(this, _infoInput);
        if (ev.key === "Enter") {
          ev.preventDefault();
          info.blur();
        } else if (ev.key === "Escape") {
          const start = __privateGet(this, _editStart);
          const colorChanged = !!start && (__privateGet(this, _value).value !== start.value || __privateGet(this, _space2).value !== start.space);
          const textDirty = info.value !== (start ? start.value : __privateGet(this, _value).value);
          if (!colorChanged && !textDirty) return;
          ev.preventDefault();
          ev.stopPropagation();
          if (colorChanged) {
            __privateSet(this, _spacePicked, start.picked);
            __privateMethod(this, _ColorInput_instances, restoreColor_fn).call(this, start.value, start.space, { edited: true });
          }
          info.value = __privateGet(this, _value).value;
          setInvalid(false);
          info.select();
        }
      }, { signal: signal2 });
    }
    __privateGet(this, _root).addEventListener("input", (ev) => ev.stopPropagation(), { signal: signal2 });
    this.addEventListener("command", (ev) => {
      const command = ev.command;
      if (!command) return;
      const possibleInvoker = ev.source || ev.invoker || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      if (possibleInvoker) {
        __privateSet(this, _lastInvoker, possibleInvoker);
        this.setAnchor(possibleInvoker);
      }
      if (command === "show-popover" || command === "show") this.show(__privateGet(this, _lastInvoker));
      else if (command === "hide-popover" || command === "close") this.close();
      else if (command === "toggle-popover" || command === "toggle") {
        if (__privateGet(this, _open).value) this.close();
        else this.show(__privateGet(this, _lastInvoker));
      }
    }, { signal: signal2 });
    (_c2 = __privateGet(this, _panel)) == null ? void 0 : _c2.addEventListener("keydown", (ev) => {
      __privateSet(this, _escapeAt, ev.key === "Escape" && !ev.defaultPrevented ? performance.now() : -Infinity);
    }, { signal: signal2 });
    (_d2 = __privateGet(this, _panel)) == null ? void 0 : _d2.addEventListener("beforetoggle", (ev) => {
      if (ev.newState === "open") __privateSet(this, _focusBeforeOpen, deepActiveElement());
    }, { signal: signal2 });
    (_e2 = __privateGet(this, _panel)) == null ? void 0 : _e2.addEventListener("toggle", () => {
      var _a3, _b3;
      const el = __privateGet(this, _panel);
      let isOpen = !el.hasAttribute("hidden");
      try {
        isOpen = (_a3 = el.matches(":popover-open")) != null ? _a3 : false;
      } catch {
      }
      __privateGet(this, _open).value = isOpen;
      const escaped = performance.now() - __privateGet(this, _escapeAt) < 500;
      __privateSet(this, _escapeAt, -Infinity);
      if (isOpen) {
        (_b3 = __privateGet(this, _focusBeforeOpen)) != null ? _b3 : __privateSet(this, _focusBeforeOpen, deepActiveElement());
      } else if (escaped) {
        const before = __privateGet(this, _focusBeforeOpen);
        const active = document.activeElement;
        const inner = __privateGet(this, _root).activeElement;
        const dropped = !active || active === document.body || active === this && (!inner || el.contains(inner));
        if (dropped && before instanceof HTMLElement && before !== document.body && before.isConnected) {
          before.focus({ preventScroll: true });
        }
      }
      if (!isOpen) __privateSet(this, _focusBeforeOpen, null);
      if (isOpen) {
        __privateMethod(this, _ColorInput_instances, resolveBackdrop_fn).call(this);
        __privateMethod(this, _ColorInput_instances, startReposition_fn).call(this);
      } else {
        __privateMethod(this, _ColorInput_instances, stopReposition_fn).call(this);
      }
      this.dispatchEvent(new CustomEvent(isOpen ? "open" : "close", { bubbles: true }));
    }, { signal: signal2 });
    __privateGet(this, _spaceSelect).addEventListener("change", () => {
      __privateMethod(this, _ColorInput_instances, setSpace_fn).call(this, __privateGet(this, _spaceSelect).value, { edited: true });
    }, { signal: signal2 });
    __privateSet(this, _previewEffectCleanup, E(() => {
      const v2 = __privateGet(this, _value).value;
      const gamut = __privateGet(this, _gamut).value;
      const contrast2 = __privateGet(this, _contrast).value;
      const shown = __privateMethod(this, _ColorInput_instances, heldDisplay_fn).call(this, v2);
      if (__privateGet(this, _infoInput) && __privateGet(this, _editingField) !== __privateGet(this, _infoInput) && __privateGet(this, _infoInput).value !== shown) {
        __privateGet(this, _infoInput).value = shown;
        if (shown !== v2 && __privateGet(this, _infoInput).scrollWidth > __privateGet(this, _infoInput).clientWidth) {
          __privateSet(this, _heldSlots, []);
          __privateGet(this, _infoInput).value = __privateMethod(this, _ColorInput_instances, heldDisplay_fn).call(this, v2);
        }
      }
      if (__privateGet(this, _chip)) __privateGet(this, _chip).style.setProperty("--value", v2);
      if (__privateGet(this, _textInput) && __privateGet(this, _editingField) !== __privateGet(this, _textInput) && __privateGet(this, _textInput).value !== v2) {
        __privateGet(this, _textInput).value = v2;
      }
      __privateMethod(this, _ColorInput_instances, announceValue_fn).call(this, v2);
      this.style.setProperty("--contrast", contrast2);
      this.style.setProperty("--counter", contrast2 === "white" ? "black" : "white");
      const gamutEl = __privateGet(this, _root).querySelector(".gamut");
      if (gamutEl) {
        const gamutOrder = ["srgb", "p3", "rec2020", "xyz"];
        const idx = gamutOrder.indexOf(gamut);
        gamutEl.style.setProperty("--gamut-index", String(idx >= 0 ? idx : 0));
      }
      const preview = __privateGet(this, _root).querySelector(".preview");
      if (preview) preview.style.setProperty("--value", v2);
      const crW = __privateGet(this, _root).querySelector(".cr-w");
      const crB = __privateGet(this, _root).querySelector(".cr-b");
      if (crW && crB) {
        try {
          const { white: cw, black: cb } = contrastRatios(v2, __privateGet(this, _backdrop).value);
          crW.textContent = `${cw.toFixed(1)}:1`;
          crB.textContent = `${cb.toFixed(1)}:1`;
        } catch {
        }
      }
    }));
    __privateSet(this, _errorEffectCleanup, E(() => {
      const error = __privateGet(this, _error).value;
      if (error) {
        this.setAttribute("data-error", "");
        if (__privateGet(this, _errorMessage)) __privateGet(this, _errorMessage).textContent = error;
        if (__privateGet(this, _textInput)) __privateGet(this, _textInput).setAttribute("aria-invalid", "true");
      } else {
        this.removeAttribute("data-error");
        if (__privateGet(this, _errorMessage)) __privateGet(this, _errorMessage).textContent = "";
        if (__privateGet(this, _textInput)) __privateGet(this, _textInput).setAttribute("aria-invalid", "false");
      }
    }));
    __privateSet(this, _schemeQuery, typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null);
    (_g = (_f = __privateGet(this, _schemeQuery)) == null ? void 0 : _f.addEventListener) == null ? void 0 : _g.call(_f, "change", __privateGet(this, _onSchemeChange));
    (_h = __privateGet(this, _panel)) == null ? void 0 : _h.addEventListener("transitionend", __privateGet(this, _onPanelTransition));
    __privateSet(this, _colorSchemeEffectCleanup, E(() => {
      const theme = __privateGet(this, _theme).value;
      const colorScheme = theme === "auto" ? "light dark" : theme;
      this.style.setProperty("color-scheme", colorScheme);
      __privateMethod(this, _ColorInput_instances, resolveBackdrop_fn).call(this);
    }));
    if (!this.hasAttribute("value")) this.setAttribute("value", DEFAULT_VALUE);
    const authored = __privateGet(this, _authoredSpace);
    __privateSet(this, _authoredSpace, null);
    const authoredSpace = authored && __privateMethod(this, _ColorInput_instances, isOffered_fn).call(this, authored) ? authored : null;
    if (authored && !authoredSpace) __privateSet(this, _spacePicked, false);
    const initialSpace = authoredSpace || __privateGet(this, _spacePicked) ? null : __privateMethod(this, _ColorInput_instances, initialSpace_fn).call(this);
    const startSpace = authoredSpace != null ? authoredSpace : initialSpace;
    if (startSpace) {
      __privateGet(this, _space2).value = startSpace;
      const origin = __privateGet(this, _switchOrigin);
      if ((origin == null ? void 0 : origin.shown) === __privateGet(this, _value).value && origin.space !== startSpace) {
        try {
          const shown = authoredSpace ? origin.value : __privateMethod(this, _ColorInput_instances, convertTo_fn).call(this, origin.value, startSpace);
          __privateSet(this, _switchOrigin, { ...origin, shown });
          __privateGet(this, _value).value = shown;
          __privateSet(this, _attrsStale, true);
        } catch {
        }
      }
    }
    if (__privateGet(this, _attrsStale)) __privateMethod(this, _ColorInput_instances, writeBackAttrs_fn).call(this);
    if (startSpace || !this.hasAttribute("colorspace")) {
      __privateSet(this, _programmaticUpdate, true);
      this.setAttribute("colorspace", __privateGet(this, _space2).value);
      __privateSet(this, _programmaticUpdate, false);
    }
    __privateGet(this, _spaceSelect).value = __privateGet(this, _space2).value;
    if (!initialSpace) {
      try {
        const authored2 = __privateGet(this, _value).value;
        const { ch } = parseIntoChannels(__privateGet(this, _space2).value, authored2);
        const normalized = gencolor(__privateGet(this, _space2).value, ch);
        const keep = __privateGet(this, _space2).value === "hex" && /^#(?:[0-9a-f]{3}){1,2}$|^#(?:[0-9a-f]{4}){1,2}$/.test(authored2) && expandHex(authored2) === expandHex(normalized);
        __privateGet(this, _value).value = __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, keep ? authored2 : normalized);
      } catch {
      }
    }
    __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
    __privateSet(this, _announceReady, true);
    (_i = __privateGet(this, _defaultState)) != null ? _i : __privateSet(this, _defaultState, { value: __privateGet(this, _value).value, space: __privateGet(this, _space2).value });
    (_k = (_j = __privateGet(this, _defaultState)).picked) != null ? _k : _j.picked = __privateGet(this, _spacePicked);
    if (__privateGet(this, _pendingRestore) !== null) {
      const state = __privateGet(this, _pendingRestore);
      __privateSet(this, _pendingRestore, null);
      this.formStateRestoreCallback(state);
    }
    __privateSet(this, _formValueEffectCleanup, E(() => {
      __privateGet(this, _value).value;
      __privateGet(this, _space2).value;
      __privateMethod(this, _ColorInput_instances, syncFormValue_fn).call(this);
    }));
    __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this);
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this), { once: true, signal: signal2 });
    } else {
      queueMicrotask(() => __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this));
    }
  }
  // Element.moveBefore() keeps listeners and state when this hook exists
  // (no disconnect + connect). Engines differ on the popover: Chromium keeps
  // it open, Firefox hides it with no toggle event, so re-read the real state
  // or the toggle command gets stuck on a stale #open.
  connectedMoveCallback() {
    var _a2;
    const el = __privateGet(this, _panel);
    let isOpen = !!el && !el.hasAttribute("hidden");
    try {
      isOpen = (_a2 = el == null ? void 0 : el.matches(":popover-open")) != null ? _a2 : false;
    } catch {
    }
    __privateGet(this, _open).value = isOpen;
    __privateMethod(this, _ColorInput_instances, stopReposition_fn).call(this);
    if (isOpen) __privateMethod(this, _ColorInput_instances, startReposition_fn).call(this);
    __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this);
  }
  disconnectedCallback() {
    var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l;
    (_a2 = __privateGet(this, _connection)) == null ? void 0 : _a2.abort();
    __privateSet(this, _connection, null);
    __privateGet(this, _open).value = false;
    __privateMethod(this, _ColorInput_instances, stopReposition_fn).call(this);
    __privateSet(this, _heldSlots, null);
    (_c2 = (_b2 = __privateGet(this, _schemeQuery)) == null ? void 0 : _b2.removeEventListener) == null ? void 0 : _c2.call(_b2, "change", __privateGet(this, _onSchemeChange));
    __privateSet(this, _schemeQuery, null);
    (_d2 = __privateGet(this, _panel)) == null ? void 0 : _d2.removeEventListener("transitionend", __privateGet(this, _onPanelTransition));
    (_e2 = __privateGet(this, _colorSchemeEffectCleanup)) == null ? void 0 : _e2.call(this);
    (_f = __privateGet(this, _previewEffectCleanup)) == null ? void 0 : _f.call(this);
    (_g = __privateGet(this, _errorEffectCleanup)) == null ? void 0 : _g.call(this);
    (_h = __privateGet(this, _areaPickerEffectCleanup)) == null ? void 0 : _h.call(this);
    (_i = __privateGet(this, _formValueEffectCleanup)) == null ? void 0 : _i.call(this);
    (_j = __privateGet(this, _labelObserver)) == null ? void 0 : _j.disconnect();
    __privateSet(this, _observedLabels, []);
    (_k = __privateGet(this, _areaPickerGamutBoundariesEffectCleanup)) == null ? void 0 : _k.call(this);
    (_l = __privateGet(this, _areaPicker)) == null ? void 0 : _l.unmount();
    __privateSet(this, _editingField, null);
    __privateSet(this, _editStart, null);
    __privateSet(this, _announceReady, false);
    if (__privateGet(this, _announceTimeout) !== null) {
      clearTimeout(__privateGet(this, _announceTimeout));
      __privateSet(this, _announceTimeout, null);
    }
  }
  attributeChangedCallback(name, _old, value) {
    if (value === _old) return;
    if (__privateGet(this, _programmaticUpdate)) return;
    if (name === "value" && typeof value === "string") {
      try {
        const prevSpace = __privateGet(this, _space2).value;
        const fitted = __privateMethod(this, _ColorInput_instances, placeColor_fn).call(this, value);
        __privateGet(this, _value).value = fitted.value;
        __privateGet(this, _space2).value = fitted.space;
        if (fitted.value !== value) __privateMethod(this, _ColorInput_instances, writeBackAttrs_fn).call(this);
        __privateMethod(this, _ColorInput_instances, syncPanel_fn).call(this, __privateGet(this, _space2).value !== prevSpace);
      } catch {
      }
    }
    if (name === "colorspace" && value) {
      const next = toColorSpace(value);
      if (next && !__privateMethod(this, _ColorInput_instances, isOffered_fn).call(this, next)) {
        __privateMethod(this, _ColorInput_instances, writeBackAttrs_fn).call(this);
      } else if (next) {
        const prevSpace = __privateGet(this, _space2).value;
        __privateMethod(this, _ColorInput_instances, pickSpace_fn).call(this, next);
        __privateGet(this, _space2).value = next;
        if (next !== value && __privateGet(this, _spaceSelect)) {
          __privateSet(this, _programmaticUpdate, true);
          this.setAttribute("colorspace", next);
          __privateSet(this, _programmaticUpdate, false);
        }
        __privateMethod(this, _ColorInput_instances, syncPanel_fn).call(this, next !== prevSpace);
      }
    }
    if (name === "theme") {
      __privateGet(this, _theme).value = value || "auto";
    }
    if (name === "no-alpha") {
      __privateGet(this, _noAlpha).value = value !== null;
      if (__privateGet(this, _controls)) __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
    }
    if (name === "colorspaces") __privateMethod(this, _ColorInput_instances, applySpaceList_fn).call(this);
    if (name === "aria-label") __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this);
    if (name === "no-gamut-boundaries") {
      __privateGet(this, _showGamutBoundaries2).value = value === null;
    }
    if (name === "no-hex-shorten") {
      __privateGet(this, _noHexShorten).value = value !== null;
    }
  }
}
_value = new WeakMap();
_switchOrigin = new WeakMap();
_space2 = new WeakMap();
_theme = new WeakMap();
_open = new WeakMap();
_anchor = new WeakMap();
_error = new WeakMap();
_noAlpha = new WeakMap();
_noHexShorten = new WeakMap();
_showGamutBoundaries2 = new WeakMap();
_backdrop = new WeakMap();
_contrast = new WeakMap();
_schemeQuery = new WeakMap();
_onSchemeChange = new WeakMap();
_gamut = new WeakMap();
_previewEffectCleanup = new WeakMap();
_colorSchemeEffectCleanup = new WeakMap();
_errorEffectCleanup = new WeakMap();
_controlsEffectCleanup = new WeakMap();
_controlsUpdate = new WeakMap();
_cancelPendingApply = new WeakMap();
_areaPickerEffectCleanup = new WeakMap();
_formValueEffectCleanup = new WeakMap();
_areaPickerGamutBoundariesEffectCleanup = new WeakMap();
_areaPicker = new WeakMap();
_programmaticUpdate = new WeakMap();
_ColorInput_instances = new WeakSet();
// Infer the working colorspace from a color string. Hex and functional
// notations express a format preference; named colors (`rebeccapurple`)
// don't, so they default to oklch rather than srgb.
// Pass `keep` (the current space) for incoming values: a string that names
// the same space under another alias (`color(xyz …)` parses as xyz-d65)
// stays in the current space, so echoing the component's own value back
// never re-renders the controls mid-drag
detectSpace_fn = function(value, parsedSpaceId, keep) {
  const detected = __privateMethod(this, _ColorInput_instances, detectFormat_fn).call(this, value, parsedSpaceId);
  return keep && isSameColorSpace(detected, keep) ? keep : detected;
};
detectFormat_fn = function(value, parsedSpaceId) {
  var _a2;
  const v2 = value.trim();
  if (v2.startsWith("#")) return "hex";
  if (/^[a-z]+$/i.test(v2)) return DEFAULT_SPACE;
  const sid = reverseColorJSSpaceID(parsedSpaceId);
  return (_a2 = asColorSpace(sid === "rgb" ? "srgb" : sid)) != null ? _a2 : DEFAULT_SPACE;
};
// The spaces the menu offers (the `colorspaces` attribute), or null for all.
// Read from the attribute every time, so it applies during upgrade no
// matter which attribute the parser hands over first
spaceList_fn = function() {
  return parseSpaceList(this.getAttribute("colorspaces"));
};
isOffered_fn = function(space) {
  const list = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this);
  return !list || list.includes(space);
};
// `value` converted to `space` at display precision, as a space switch does
convertTo_fn = function(value, space) {
  const converted = toGamut(to(parseCSSColor(value), getColorJSSpaceID(space === "hex" ? "srgb" : space)));
  const out = gencolor(space, displayChannels(space, serialize(converted, { precision: 12 })).ch);
  return space === "hex" ? __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, out) : out;
};
// A color that arrives in a space the menu doesn't offer is edited in the
// first space the list names. The original string is kept as the switch
// origin, so picking its space again later (if it becomes offered) or
// switching back and forth stays lossless
fitToOffered_fn = function(value, space, target) {
  const list = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this);
  if (!list || list.includes(space)) return { value, space };
  target != null ? target : target = list[0];
  const shown = __privateMethod(this, _ColorInput_instances, convertTo_fn).call(this, value, target);
  __privateSet(this, _switchOrigin, { value, space, shown });
  return { value: shown, space: target };
};
_authoredSpace = new WeakMap();
_spacePicked = new WeakMap();
pickSpace_fn = function(space) {
  __privateSet(this, _spacePicked, space !== this.initialColorspace);
  if (!__privateGet(this, _spaceSelect)) __privateSet(this, _authoredSpace, space);
};
// The space `initial-colorspace` asks for, if the menu offers it
initialSpace_fn = function() {
  const space = toColorSpace(this.getAttribute("initial-colorspace"));
  return space && __privateMethod(this, _ColorInput_instances, isOffered_fn).call(this, space) ? space : null;
};
// Where a color set from code opens: in `initial-colorspace` until someone
// picks another space, with its string kept as written; otherwise in the
// space its notation names. Throws when it isn't a color
placeColor_fn = function(value) {
  const space = __privateMethod(this, _ColorInput_instances, detectSpace_fn).call(this, value, parse(value).spaceId, __privateGet(this, _space2).value);
  const initial = __privateGet(this, _spacePicked) ? null : __privateMethod(this, _ColorInput_instances, initialSpace_fn).call(this);
  const fitted = __privateMethod(this, _ColorInput_instances, fitToOffered_fn).call(this, value, space, initial != null ? initial : void 0);
  return { value: fitted.value, space: initial != null ? initial : fitted.space };
};
setSpace_fn = function(s2, { edited = false, picked = true } = {}) {
  var _a2, _b2, _c2;
  const next = s2 ? toColorSpace(s2) : (_b2 = (_a2 = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this)) == null ? void 0 : _a2[0]) != null ? _b2 : DEFAULT_SPACE;
  if (!next || !__privateMethod(this, _ColorInput_instances, isOffered_fn).call(this, next)) return;
  const prevSpace = __privateGet(this, _space2).value;
  if (picked && s2 && (next !== prevSpace || !__privateGet(this, _spaceSelect))) __privateMethod(this, _ColorInput_instances, pickSpace_fn).call(this, next);
  if (next === prevSpace) return;
  __privateGet(this, _space2).value = next;
  __privateSet(this, _programmaticUpdate, true);
  this.setAttribute("colorspace", next);
  try {
    const prev = __privateGet(this, _value).value;
    const origin = ((_c2 = __privateGet(this, _switchOrigin)) == null ? void 0 : _c2.shown) === prev ? __privateGet(this, _switchOrigin) : { value: prev, space: prevSpace };
    let newValue = next === origin.space ? origin.value : __privateMethod(this, _ColorInput_instances, convertTo_fn).call(this, origin.value, next);
    if (next === "hex") {
      newValue = __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, newValue);
    }
    __privateSet(this, _switchOrigin, { value: origin.value, space: origin.space, shown: newValue });
    __privateGet(this, _value).value = newValue;
    this.setAttribute("value", newValue);
    __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
  } catch {
  }
  __privateSet(this, _programmaticUpdate, false);
  __privateMethod(this, _ColorInput_instances, syncPanel_fn).call(this, true);
};
// #rgb / #rgba → #rrggbb / #rrggbbaa when `no-hex-shorten` is set; any
// other string passes through untouched
hexOut_fn = function(color) {
  return __privateGet(this, _noHexShorten).value && /^#(?:[0-9a-f]{3}){1,2}$|^#[0-9a-f]{4}$/i.test(color) ? expandHex(color) : color;
};
_internals = new WeakMap();
_defaultState = new WeakMap();
_disabled = new WeakMap();
_pendingRestore = new WeakMap();
syncFormValue_fn = function() {
  var _a2, _b2;
  const value = __privateGet(this, _value).value;
  try {
    (_b2 = (_a2 = __privateGet(this, _internals)) == null ? void 0 : _a2.setFormValue) == null ? void 0 : _b2.call(_a2, value, JSON.stringify({ value, colorspace: __privateGet(this, _space2).value }));
  } catch {
  }
};
_labelObserver = new WeakMap();
_observedLabels = new WeakMap();
syncAccessibleName_fn = function() {
  var _a2, _b2, _c2;
  if (!this.isConnected) return;
  const trigger = __privateGet(this, _root).querySelector("button.trigger");
  const text = __privateGet(this, _root).querySelector(".text-input");
  const labels = Array.from(this.labels);
  const sameLabels = labels.length === __privateGet(this, _observedLabels).length && labels.every((l2, i2) => l2 === __privateGet(this, _observedLabels)[i2]);
  if (!sameLabels && typeof MutationObserver !== "undefined") {
    (_a2 = __privateGet(this, _labelObserver)) == null ? void 0 : _a2.disconnect();
    (_b2 = __privateGet(this, _labelObserver)) != null ? _b2 : __privateSet(this, _labelObserver, new MutationObserver(() => __privateMethod(this, _ColorInput_instances, syncAccessibleName_fn).call(this)));
    labels.forEach((l2) => __privateGet(this, _labelObserver).observe(l2, { childList: true, characterData: true, subtree: true }));
    __privateSet(this, _observedLabels, labels);
  }
  const fromLabels = labels.map((label) => labelText(label).replace(/\s+/g, " ").trim()).filter(Boolean).join(" ");
  const name = ((_c2 = this.getAttribute("aria-label")) == null ? void 0 : _c2.trim()) || fromLabels;
  const set2 = (el, label) => {
    if (el && el.getAttribute("aria-label") !== label) el.setAttribute("aria-label", label);
  };
  set2(trigger, name ? `${name}, open color picker` : "Open color picker");
  set2(text, name || "Color value");
};
isInlinePickerVisible_fn = function() {
  return __privateGet(this, _panel) ? getComputedStyle(__privateGet(this, _panel)).display !== "none" : false;
};
_root = new WeakMap();
_panel = new WeakMap();
_controls = new WeakMap();
_spaceSelect = new WeakMap();
_infoInput = new WeakMap();
_heldSlots = new WeakMap();
_chip = new WeakMap();
_internalTrigger = new WeakMap();
_textInput = new WeakMap();
_errorMessage = new WeakMap();
_lastInvoker = new WeakMap();
_focusBeforeOpen = new WeakMap();
_escapeAt = new WeakMap();
_editingField = new WeakMap();
_editStart = new WeakMap();
_valueLiveRegion = new WeakMap();
_announceTimeout = new WeakMap();
_announceReady = new WeakMap();
_connection = new WeakMap();
// A property set before the element upgraded (common with frameworks)
// shadows the class accessor; re-run it through the setter
upgradeProperty_fn = function(prop) {
  if (!Object.prototype.hasOwnProperty.call(this, prop)) return;
  const v2 = this[prop];
  delete this[prop];
  this[prop] = v2;
};
/**
 * Read the panel's painted background (Canvas, or a ::part(panel) override)
 * into #backdrop. A translucent (glassy) panel is painted over the
 * white/black of the used color scheme, the best guess for the unknown page
 * behind it; that same fallback covers a panel whose background can't be
 * read (jsdom, a background-image).
 */
resolveBackdrop_fn = function() {
  var _a2, _b2, _c2;
  const theme = __privateGet(this, _theme).peek();
  const dark = theme === "dark" || theme === "auto" && !!((_a2 = __privateGet(this, _schemeQuery)) == null ? void 0 : _a2.matches);
  let backdrop = dark ? "black" : "white";
  try {
    const bg = __privateGet(this, _panel) ? getComputedStyle(__privateGet(this, _panel)).backgroundColor : "";
    const parsed = bg ? parseCSSColor(bg) : null;
    if (parsed && ((_b2 = parsed.alpha) != null ? _b2 : 1) >= 1) backdrop = bg;
    else if (parsed && ((_c2 = parsed.alpha) != null ? _c2 : 0) > 0) {
      backdrop = serialize(compositeOver(parsed, backdrop), { format: "color", inGamut: false });
    }
  } catch {
  }
  if (backdrop !== __privateGet(this, _backdrop).peek()) __privateGet(this, _backdrop).value = backdrop;
};
_onPanelTransition = new WeakMap();
/**
 * The footer text for `v` while a drag is live: each token after the color
 * function's name is padded at its start with figure spaces (digit-wide) to
 * the widest it has been this drag, so numbers read right-aligned and
 * nothing after them moves. Display only: el.value, change events and the
 * copy button keep the plain string. Hex has no tokens to hold.
 */
heldDisplay_fn = function(v2) {
  const held = __privateGet(this, _heldSlots);
  const m = held && /^(color\(\s*[\w-]+ |[\w-]+\()(.*)$/.exec(v2);
  if (!held || !m) return v2;
  const parts = m[2].split(" ");
  if (held.length && held.length !== parts.length) held.length = 0;
  return m[1] + parts.map((p2, i2) => {
    var _a2;
    held[i2] = Math.max((_a2 = held[i2]) != null ? _a2 : 0, p2.length);
    return " ".repeat(held[i2] - p2.length) + p2;
  }).join(" ");
};
_attrsStale = new WeakMap();
writeBackAttrs_fn = function() {
  if (!__privateGet(this, _spaceSelect)) {
    __privateSet(this, _attrsStale, true);
    return;
  }
  __privateSet(this, _attrsStale, false);
  __privateSet(this, _programmaticUpdate, true);
  if (this.hasAttribute("value")) this.setAttribute("value", __privateGet(this, _value).value);
  if (this.hasAttribute("colorspace")) this.setAttribute("colorspace", __privateGet(this, _space2).value);
  __privateSet(this, _programmaticUpdate, false);
};
// The menu: every space under its gamut group, or exactly the `colorspaces`
// list in its own order (a curated list needs no grouping). With a single
// space there is nothing to choose, so the menu hides
renderSpaceOptions_fn = function() {
  var _a2;
  if (!__privateGet(this, _spaceSelect)) return;
  const list = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this);
  __privateGet(this, _spaceSelect).innerHTML = list ? list.map(spaceOption).join("") : SPACE_GROUPS.map(([label, spaces]) => `<optgroup label="${label}">${spaces.map(spaceOption).join("")}</optgroup>`).join("");
  const hadFocus = __privateGet(this, _root).activeElement === __privateGet(this, _spaceSelect);
  __privateGet(this, _spaceSelect).hidden = (list == null ? void 0 : list.length) === 1;
  if (hadFocus && __privateGet(this, _spaceSelect).hidden) (_a2 = __privateGet(this, _infoInput)) == null ? void 0 : _a2.focus({ preventScroll: true });
  __privateGet(this, _spaceSelect).value = __privateGet(this, _space2).value;
};
// The `colorspaces` list changed: rebuild the menu, and move a color whose
// space just left it into the first offered space. Before the first render
// (during upgrade) that move is silent, like the value attribute's
applySpaceList_fn = function() {
  const space = __privateGet(this, _space2).value;
  if (!__privateMethod(this, _ColorInput_instances, isOffered_fn).call(this, space)) {
    const fallback = __privateMethod(this, _ColorInput_instances, spaceList_fn).call(this)[0];
    if (__privateGet(this, _spaceSelect)) {
      __privateMethod(this, _ColorInput_instances, renderSpaceOptions_fn).call(this);
      __privateMethod(this, _ColorInput_instances, setSpace_fn).call(this, fallback, { picked: false });
      return;
    }
    try {
      const authored = this.getAttribute("value");
      let from = __privateGet(this, _value).value;
      let fromSpace = space;
      if (authored && authored !== from) {
        try {
          fromSpace = __privateMethod(this, _ColorInput_instances, detectSpace_fn).call(this, authored, parse(authored).spaceId, space);
          from = authored;
        } catch {
        }
      }
      const fitted = __privateMethod(this, _ColorInput_instances, fitToOffered_fn).call(this, from, fromSpace);
      __privateGet(this, _value).value = fitted.value;
      __privateGet(this, _space2).value = fitted.space;
      __privateMethod(this, _ColorInput_instances, writeBackAttrs_fn).call(this);
    } catch {
    }
  }
  __privateMethod(this, _ColorInput_instances, renderSpaceOptions_fn).call(this);
};
// Bring the panel's space select, sliders and number fields in line with a
// value or space that arrived from outside the panel (the value property,
// a value/colorspace attribute, a form restore). Before the first render
// there is nothing to sync; connectedCallback renders from current state
syncPanel_fn = function(spaceChanged) {
  var _a2;
  (_a2 = __privateGet(this, _cancelPendingApply)) == null ? void 0 : _a2.call(this);
  if (__privateGet(this, _spaceSelect)) __privateGet(this, _spaceSelect).value = __privateGet(this, _space2).value;
  if (!__privateGet(this, _controlsUpdate)) return;
  if (spaceChanged) __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
  else __privateMethod(this, _ColorInput_instances, updateControls_fn).call(this);
};
// `change` fires for every update, code's included. `edited` marks one the
// user made that moved the color: like <input type="color">, that fires
// `input` first, and setting `value` from code never does
emitChange_fn = function(edited = false) {
  if (edited) this.dispatchEvent(new CustomEvent("input", { detail: __privateMethod(this, _ColorInput_instances, changeDetail_fn).call(this), bubbles: true, composed: true }));
  this.dispatchEvent(new CustomEvent("change", { detail: __privateMethod(this, _ColorInput_instances, changeDetail_fn).call(this), bubbles: true }));
};
changeDetail_fn = function() {
  let coords = [0, 0, 0], alpha = 1;
  try {
    ({ coords, alpha } = this.getCoords());
  } catch {
  }
  return { value: __privateGet(this, _value).value, colorspace: __privateGet(this, _space2).value, gamut: __privateGet(this, _gamut).value, coords, alpha };
};
// The footer field used to be an <output>, whose implicit role="status"
// announced the color to screen readers. An <input> doesn't, so mirror the
// value into a live region — but only once it settles, since announcing
// every frame of a slider or area drag is unusable. Typing is skipped
// entirely; the field already echoes what the user entered.
announceValue_fn = function(v2) {
  if (!__privateGet(this, _valueLiveRegion) || !__privateGet(this, _announceReady)) return;
  if (__privateGet(this, _announceTimeout) !== null) clearTimeout(__privateGet(this, _announceTimeout));
  __privateSet(this, _announceTimeout, window.setTimeout(() => {
    __privateSet(this, _announceTimeout, null);
    if (__privateGet(this, _editingField)) return;
    if (__privateGet(this, _valueLiveRegion)) __privateGet(this, _valueLiveRegion).textContent = v2;
  }, ANNOUNCE_DELAY));
};
validateAndSetColor_fn = function(rawValue) {
  var _a2;
  const inputValue = preprocessColorInput(rawValue != null ? rawValue : "");
  if (!inputValue) return false;
  try {
    const parsed = parse(inputValue);
    const fitted = __privateMethod(this, _ColorInput_instances, fitToOffered_fn).call(this, inputValue, __privateMethod(this, _ColorInput_instances, detectSpace_fn).call(this, inputValue, parsed.spaceId, __privateGet(this, _space2).value));
    const nextSpace = fitted.space;
    const spaceChanged = nextSpace !== __privateGet(this, _space2).value;
    (_a2 = __privateGet(this, _cancelPendingApply)) == null ? void 0 : _a2.call(this);
    const committed = __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, fitted.value);
    const edited = spaceChanged || committed !== __privateGet(this, _value).value;
    if (spaceChanged) __privateMethod(this, _ColorInput_instances, pickSpace_fn).call(this, nextSpace);
    __privateGet(this, _space2).value = nextSpace;
    __privateGet(this, _value).value = committed;
    __privateSet(this, _programmaticUpdate, true);
    this.setAttribute("value", committed);
    this.setAttribute("colorspace", nextSpace);
    __privateSet(this, _programmaticUpdate, false);
    if (__privateGet(this, _spaceSelect)) __privateGet(this, _spaceSelect).value = nextSpace;
    __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
    if (spaceChanged) __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
    else __privateMethod(this, _ColorInput_instances, updateControls_fn).call(this);
    return true;
  } catch {
    return false;
  }
};
// Put back an exact value/space pair without re-detecting the space, so an
// abandoned edit lands back where it started even when the space came from
// `initial-colorspace` rather than the value string
restoreColor_fn = function(value, space, { silent = false, edited = false } = {}) {
  try {
    ({ value, space } = __privateMethod(this, _ColorInput_instances, fitToOffered_fn).call(this, value, space));
  } catch {
  }
  const spaceChanged = space !== __privateGet(this, _space2).value;
  __privateGet(this, _space2).value = space;
  __privateGet(this, _value).value = value;
  __privateSet(this, _programmaticUpdate, true);
  this.setAttribute("value", value);
  this.setAttribute("colorspace", space);
  __privateSet(this, _programmaticUpdate, false);
  __privateMethod(this, _ColorInput_instances, syncPanel_fn).call(this, spaceChanged);
  if (!silent) __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
};
_lastPlacement = new WeakMap();
_lastPanelSize = new WeakMap();
_cleanup = new WeakMap();
_followed = new WeakMap();
_rafId = new WeakMap();
// The stylesheet's anchor positioning places the panel at the built-in
// trigger, above or below it. That's all it can do: for any other opener, or
// when the panel is taller than the room on both sides (a phone in
// landscape), #positionNow() places it instead
usingCSSAnchor_fn = function(panel) {
  var _a2, _b2;
  const anchor = (_b2 = (_a2 = __privateGet(this, _anchor).value) != null ? _a2 : __privateGet(this, _lastInvoker)) != null ? _b2 : __privateGet(this, _internalTrigger);
  if (!supportsAnchor || !anchor || anchor !== __privateGet(this, _internalTrigger)) return false;
  if (!panel.dataset.placement && getComputedStyle(panel).position !== "fixed") return true;
  const { top, bottom } = anchor.getBoundingClientRect();
  const vh = window.innerHeight;
  const room = Math.max(Math.min(top, vh), vh - Math.max(bottom, 0)) - CSS_ANCHOR_GAP;
  return __privateMethod(this, _ColorInput_instances, measurePanel_fn).call(this, panel).height <= room;
};
startReposition_fn = function() {
  var _a2, _b2;
  const anchor = (_b2 = (_a2 = __privateGet(this, _anchor).value) != null ? _a2 : __privateGet(this, _lastInvoker)) != null ? _b2 : __privateGet(this, _internalTrigger);
  if (__privateGet(this, _cleanup).length && anchor === __privateGet(this, _followed)) return;
  __privateMethod(this, _ColorInput_instances, stopReposition_fn).call(this);
  __privateSet(this, _followed, anchor != null ? anchor : null);
  __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this);
  if (!anchor || !__privateGet(this, _panel)) return;
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this));
    ro.observe(anchor);
    ro.observe(__privateGet(this, _panel));
    ro.observe(document.documentElement);
    __privateGet(this, _cleanup).push(() => ro.disconnect());
  } else {
    const onResize = () => __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this);
    window.addEventListener("resize", onResize);
    __privateGet(this, _cleanup).push(() => window.removeEventListener("resize", onResize));
  }
  if (window.visualViewport) {
    const onVV = () => __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this);
    window.visualViewport.addEventListener("resize", onVV);
    window.visualViewport.addEventListener("scroll", onVV);
    __privateGet(this, _cleanup).push(() => {
      var _a3, _b3;
      (_a3 = window.visualViewport) == null ? void 0 : _a3.removeEventListener("resize", onVV);
      (_b3 = window.visualViewport) == null ? void 0 : _b3.removeEventListener("scroll", onVV);
    });
  }
  const scrollParents = getScrollParents(anchor);
  scrollParents.forEach((sp) => {
    const onScroll = () => __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this);
    sp.addEventListener("scroll", onScroll, { passive: true });
    __privateGet(this, _cleanup).push(() => sp.removeEventListener("scroll", onScroll));
  });
  if (typeof IntersectionObserver !== "undefined") {
    const io = new IntersectionObserver(() => __privateMethod(this, _ColorInput_instances, scheduleReposition_fn).call(this), { threshold: 0 });
    io.observe(anchor);
    __privateGet(this, _cleanup).push(() => io.disconnect());
  }
};
stopReposition_fn = function() {
  __privateGet(this, _cleanup).forEach((fn) => fn());
  __privateSet(this, _cleanup, []);
  if (__privateGet(this, _rafId) !== null) {
    cancelAnimationFrame(__privateGet(this, _rafId));
    __privateSet(this, _rafId, null);
  }
};
scheduleReposition_fn = function() {
  if (__privateGet(this, _rafId) !== null) return;
  __privateSet(this, _rafId, requestAnimationFrame(() => {
    __privateSet(this, _rafId, null);
    __privateMethod(this, _ColorInput_instances, positionNow_fn).call(this);
  }));
};
positionNow_fn = function() {
  var _a2, _b2;
  if (!__privateGet(this, _panel)) return;
  const panel = __privateGet(this, _panel);
  if (__privateMethod(this, _ColorInput_instances, usingCSSAnchor_fn).call(this, panel)) {
    if (panel.dataset.placement) {
      delete panel.dataset.placement;
      for (const prop of ["position", "left", "top", "max-height", "overflow"]) panel.style.removeProperty(prop);
    }
    return;
  }
  (_b2 = (_a2 = panel.dataset).placement) != null ? _b2 : _a2.placement = "bottom-center";
  panel.style.position = "fixed";
  const anchorRect = __privateMethod(this, _ColorInput_instances, getAnchorRect_fn).call(this);
  const insets = getSafeAreaInsets();
  const viewport = getViewportClampRect(insets);
  const natural = __privateMethod(this, _ColorInput_instances, measurePanel_fn).call(this, panel);
  const maxPanelHeight = viewport.bottom - viewport.top;
  const size = { width: natural.width, height: Math.min(natural.height, maxPanelHeight) };
  const candidates = computeCandidates(anchorRect, size);
  for (const c4 of candidates) {
    if (!/^(right|left)/.test(c4.placement)) continue;
    c4.top = Math.min(Math.max(c4.top, viewport.top), viewport.bottom - size.height);
    c4.bottom = c4.top + size.height;
  }
  const pick = findFirstFitOrMaxArea(candidates, viewport, __privateGet(this, _lastPlacement));
  __privateSet(this, _lastPlacement, pick.placement);
  const left = Math.round(Math.min(Math.max(pick.left, viewport.left), viewport.right - size.width));
  let top = Math.round(Math.min(Math.max(pick.top, viewport.top), viewport.bottom - size.height));
  const below = Math.round(anchorRect.bottom + GUTTER);
  if (pick.placement.startsWith("top") && top + size.height > anchorRect.top - GUTTER && below + size.height <= viewport.bottom) {
    top = below;
    pick.placement = pick.placement.replace("top", "bottom");
  }
  if (natural.height > maxPanelHeight) {
    panel.style.maxHeight = `${maxPanelHeight}px`;
    panel.style.overflow = "auto";
  } else if (panel.style.maxHeight) {
    panel.style.maxHeight = "";
    panel.style.overflow = "";
  }
  panel.style.left = `${left}px`;
  panel.style.top = `${top}px`;
  panel.dataset.placement = pick.placement;
};
getAnchorRect_fn = function() {
  var _a2, _b2, _c2, _d2, _e2, _f, _g;
  const anchor = (_c2 = (_b2 = (_a2 = __privateGet(this, _anchor).value) != null ? _a2 : __privateGet(this, _lastInvoker)) != null ? _b2 : __privateGet(this, _internalTrigger)) != null ? _c2 : this;
  if (!anchor.isConnected) {
    const vw = (_e2 = (_d2 = window.visualViewport) == null ? void 0 : _d2.width) != null ? _e2 : window.innerWidth;
    const vh = (_g = (_f = window.visualViewport) == null ? void 0 : _f.height) != null ? _g : window.innerHeight;
    const cx = vw / 2;
    const cy = vh / 2;
    return { left: cx, top: cy, right: cx, bottom: cy, width: 0, height: 0 };
  }
  const rect = anchor.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height
  };
};
// The panel's own size, whatever it was last clamped or moved to: measuring
// the clamped box read as "fits now" and unclamped it again, every frame.
// offsetWidth/Height also ignore the entrance animation's scale
measurePanel_fn = function(panel) {
  var _a2;
  if (panel.offsetHeight > 0) {
    const { left, maxHeight, overflow } = panel.style;
    const scrolled = panel.scrollTop;
    if (panel.dataset.placement) panel.style.left = "0px";
    panel.style.maxHeight = panel.style.overflow = "";
    const size = { width: panel.offsetWidth, height: panel.offsetHeight };
    Object.assign(panel.style, { left, maxHeight, overflow });
    if (scrolled) panel.scrollTop = scrolled;
    return __privateSet(this, _lastPanelSize, size);
  }
  const rect = panel.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    __privateSet(this, _lastPanelSize, { width: rect.width, height: rect.height });
    return __privateGet(this, _lastPanelSize);
  }
  const saved = {
    display: panel.style.display,
    position: panel.style.position,
    left: panel.style.left,
    top: panel.style.top,
    visibility: panel.style.visibility,
    maxHeight: panel.style.maxHeight
  };
  panel.style.display = "block";
  panel.style.position = "fixed";
  panel.style.left = "-99999px";
  panel.style.top = "0";
  panel.style.visibility = "hidden";
  panel.style.maxHeight = "none";
  const rect2 = panel.getBoundingClientRect();
  panel.style.display = saved.display;
  panel.style.position = saved.position;
  panel.style.left = saved.left;
  panel.style.top = saved.top;
  panel.style.visibility = saved.visibility;
  panel.style.maxHeight = saved.maxHeight;
  if (rect2.width > 0 && rect2.height > 0) {
    __privateSet(this, _lastPanelSize, { width: rect2.width, height: rect2.height });
    return __privateGet(this, _lastPanelSize);
  }
  return (_a2 = __privateGet(this, _lastPanelSize)) != null ? _a2 : { width: 560, height: 400 };
};
// ──────────────────────────────────────────────────────────────────────────────
// Control rendering
// ──────────────────────────────────────────────────────────────────────────────
renderControls_fn = function() {
  var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
  if (__privateGet(this, _controlsEffectCleanup)) __privateGet(this, _controlsEffectCleanup).call(this);
  (_a2 = __privateGet(this, _cancelPendingApply)) == null ? void 0 : _a2.call(this);
  const space = __privateGet(this, _space2).value;
  if (!__privateGet(this, _controls)) return;
  const current = parseIntoChannels(space, __privateGet(this, _value).value);
  const ch = current.ch;
  const updaters = [];
  const channelSignals = {};
  Object.keys(ch).forEach((key) => {
    channelSignals[key] = d$1(String(ch[key]));
  });
  let rafId = null;
  let pendingApply = null;
  __privateSet(this, _cancelPendingApply, () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    pendingApply = null;
  });
  const stripLeadingZeros = (s2) => s2.replace(/^0+(\d)/, "$1").replace(/^0\./, ".");
  const make = (label, key, min, max2, step = 1, bg, bgColor) => {
    var _a3, _b3;
    const wrapHue = key === "H";
    const isLabAB = (key === "A" || key === "B") && (space === "lab" || space === "oklab");
    const isPercentage = !isLabAB && ["L", "S", "C", "W", "B", "R", "G", "ALP"].includes(key);
    const isAngle = key === "H";
    const clampsDisplay = key === "C" && (space === "oklch" || space === "lch");
    const shown = (v2) => {
      const n2 = Number(v2 != null ? v2 : 0);
      return formatChannel(space, key, clampsDisplay ? Math.max(min, Math.min(max2, n2)) : n2);
    };
    const group = document.createElement("div");
    group.className = "control";
    const lab2 = document.createElement("label");
    lab2.textContent = label;
    const titleMap = {
      "L": "Lightness",
      "C": "Chroma",
      "H": "Hue",
      "S": "Saturation",
      "A": "A (green-red axis)",
      "W": "Whiteness",
      "R": "Red",
      "G": "Green",
      "ALP": "Alpha"
    };
    if (key === "B") {
      if (space === "oklab" || space === "lab") {
        lab2.title = "B (blue-yellow axis)";
      } else if (space === "hwb") {
        lab2.title = "Blackness";
      } else {
        lab2.title = "Blue";
      }
    } else if (titleMap[key]) {
      lab2.title = titleMap[key];
    }
    const range = document.createElement("input");
    range.type = "range";
    range.min = String(min);
    range.max = String(max2);
    range.step = String(step);
    range.classList.add(`ch-${key.toLowerCase()}`);
    if (bg) range.style.backgroundImage = bg;
    if (bgColor) range.style.backgroundColor = bgColor;
    range.value = String((_a3 = ch[key]) != null ? _a3 : 0);
    const name = lab2.title || label;
    const id = `ch-${key.toLowerCase()}-range`;
    range.id = id;
    lab2.htmlFor = id;
    range.setAttribute("aria-label", name);
    const unit = isAngle ? " degrees" : isPercentage ? "%" : "";
    if (key === "ALP") {
      range.classList.add("alpha");
      try {
        const c0 = gencolor(space, { ...ch, ALP: "0" });
        const c12 = gencolor(space, { ...ch, ALP: "100" });
        const interpSpace = space === "hsl" ? "hsl" : space === "lch" ? "lch" : space === "oklch" ? "oklch" : "oklab";
        range.style.background = `linear-gradient(to right in ${interpSpace}, ${c0}, ${c12}), var(--checker)`;
      } catch {
      }
    }
    const num = document.createElement("input");
    num.type = "number";
    num.min = isLabAB ? "0" : String(min);
    num.max = isLabAB ? String(Math.max(Math.abs(min), Math.abs(max2))) : String(max2);
    num.step = String(step);
    num.classList.add(`ch-${key.toLowerCase()}`);
    num.setAttribute("aria-label", name);
    const syncValueText = () => {
      const text = `${shown(ch[key])}${unit}`;
      range.setAttribute("aria-valuetext", text);
      num.setAttribute("aria-valuetext", text);
    };
    syncValueText();
    num.value = isLabAB ? String(Math.abs(Number(shown(ch[key])))) : shown(ch[key]);
    const numWrapper = document.createElement("div");
    numWrapper.className = "num-wrapper";
    numWrapper.appendChild(num);
    if (isPercentage || isAngle) {
      const unit2 = document.createElement("sup");
      unit2.textContent = isAngle ? "°" : "%";
      unit2.setAttribute("aria-hidden", "true");
      numWrapper.appendChild(unit2);
    }
    let signSup = null;
    if (isLabAB) {
      signSup = document.createElement("sup");
      signSup.setAttribute("aria-hidden", "true");
      const val = Number((_b3 = ch[key]) != null ? _b3 : 0);
      signSup.textContent = Number(shown(val)) < 0 ? "−" : "+";
      numWrapper.appendChild(signSup);
      num.value = stripLeadingZeros(String(Math.abs(Number(shown(val)))));
    }
    const apply = () => {
      const next = __privateMethod(this, _ColorInput_instances, hexOut_fn).call(this, gencolor(space, ch));
      const edited = next !== __privateGet(this, _value).value;
      __privateGet(this, _value).value = next;
      __privateSet(this, _programmaticUpdate, true);
      this.setAttribute("value", next);
      __privateSet(this, _programmaticUpdate, false);
      __privateMethod(this, _ColorInput_instances, emitChange_fn).call(this, edited);
    };
    const syncNum = (typing) => {
      const n2 = Number(shown(ch[key]));
      const text = isLabAB ? stripLeadingZeros(String(Math.abs(n2))) : shown(ch[key]);
      if (isLabAB && signSup) signSup.textContent = n2 < 0 ? "−" : "+";
      if (typing && num.value !== "" && Number(num.value) === Number(text)) return;
      num.value = text;
    };
    num.addEventListener("blur", () => syncNum(false));
    const onInput = (ev) => {
      const target = ev.target;
      if (target === num && num.value.trim() === "") return;
      let val = Number(target.value);
      if (!Number.isFinite(val)) return;
      if (isLabAB && target === num && val >= 0) {
        val = val * (signSup && signSup.textContent === "−" ? -1 : 1);
      }
      if (wrapHue) {
        val = (val % 360 + 360) % 360;
      } else {
        val = Math.max(min, Math.min(max2, val));
      }
      const formatted = formatChannel(space, key, val);
      ch[key] = formatted;
      channelSignals[key].value = formatted;
      range.value = String(ch[key]);
      syncValueText();
      syncNum(target === num);
      pendingApply = apply;
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (pendingApply) {
            pendingApply();
            pendingApply = null;
          }
        });
      }
    };
    num.addEventListener("keydown", (ev) => {
      if (ev.key !== "ArrowUp" && ev.key !== "ArrowDown") return;
      if (!ev.shiftKey && !ev.altKey && !isLabAB) return;
      ev.preventDefault();
      const dir = ev.key === "ArrowUp" ? 1 : -1;
      const delta = ev.shiftKey ? step * 10 : ev.altKey ? step * 0.1 : step;
      let val = Number(num.value) * (isLabAB && (signSup == null ? void 0 : signSup.textContent) === "−" ? -1 : 1);
      val += dir * delta;
      if (wrapHue) {
        val = (val % 360 + 360) % 360;
      } else {
        val = Math.max(min, Math.min(max2, val));
      }
      const formatted = formatChannel(space, key, val);
      ch[key] = formatted;
      channelSignals[key].value = formatted;
      range.value = String(ch[key]);
      syncValueText();
      syncNum(false);
      pendingApply = apply;
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (pendingApply) {
            pendingApply();
            pendingApply = null;
          }
        });
      }
    });
    updaters.push((newCh) => {
      const raw = newCh[key];
      if (raw === void 0) return;
      ch[key] = raw;
      if (channelSignals[key]) channelSignals[key].value = String(raw);
      range.value = String(raw);
      syncValueText();
      if (isLabAB) {
        const n2 = Number(shown(raw));
        if (signSup) signSup.textContent = n2 < 0 ? "−" : "+";
        num.value = stripLeadingZeros(String(Math.abs(n2)));
      } else {
        num.value = shown(raw);
      }
    });
    range.addEventListener("input", onInput);
    num.addEventListener("input", onInput);
    group.append(lab2, range, numWrapper);
    return group;
  };
  __privateGet(this, _controls).innerHTML = "";
  if (space === "oklab") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("L", "L", 0, 100, 1, "linear-gradient(in oklab to right, black, white)"),
      make("A", "A", -0.5, 0.5, 0.01, "linear-gradient(to right in oklab, oklab(65% -.5 .5), oklab(65% .5 .5))"),
      make("B", "B", -0.5, 0.5, 0.01, "linear-gradient(to right in oklab, oklab(47% -.03 -.32), oklab(96% 0 .25))"),
      alphaControl
    );
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const L = channelSignals.L.value || "50";
      const A = channelSignals.A.value || "0";
      const B = channelSignals.B.value || "0";
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in oklab, oklab(${L}% ${A} ${B} / 0%), oklab(${L}% ${A} ${B} / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "oklch") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("L", "L", 0, 100, 1, "linear-gradient(in oklab to right, black, white)"),
      make("C", "C", 0, 100, 1, `linear-gradient(in oklch to right, oklch(${(_b2 = ch.L) != null ? _b2 : 0}% 1% ${(_c2 = ch.H) != null ? _c2 : 0}), oklch(${(_d2 = ch.L) != null ? _d2 : 0}% 100% ${(_e2 = ch.H) != null ? _e2 : 0}))`),
      make("H", "H", 0, 359, 1, "linear-gradient(to right in oklch longer hue, oklch(90% 75% 0), oklch(90% 75% 0))"),
      alphaControl
    );
    const cRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-c');
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const L = channelSignals.L.value || "0";
      const C = channelSignals.C.value || "0";
      const H = channelSignals.H.value || "0";
      if (cRange) {
        cRange.style.backgroundImage = `linear-gradient(in oklch to right, oklch(${L}% 1% ${H}deg), oklch(${L}% 100% ${H}deg))`;
      }
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in oklch, oklch(${L}% ${C}% ${H} / 0%), oklch(${L}% ${C}% ${H} / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "lab") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("L", "L", 0, 100, 1, "linear-gradient(in lab to right, black, white)"),
      make("A", "A", -160, 160, 1, "linear-gradient(to right in oklab, lab(85% -100 100), lab(55% 100 100))"),
      make("B", "B", -160, 160, 1, "linear-gradient(to right in oklab, lab(31% 70 -120), lab(96% 0 120))"),
      alphaControl
    );
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const L = channelSignals.L.value || "50";
      const A = channelSignals.A.value || "0";
      const B = channelSignals.B.value || "0";
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in lab, lab(${L}% ${A} ${B} / 0%), lab(${L}% ${A} ${B} / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "lch") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("L", "L", 0, 100, 1, "linear-gradient(in lab to right, black, white)"),
      make("C", "C", 0, 100, 1, `linear-gradient(in lch to right, lch(${(_f = ch.L) != null ? _f : 0}% 1% ${(_g = ch.H) != null ? _g : 0}), lch(${(_h = ch.L) != null ? _h : 0}% 100% ${(_i = ch.H) != null ? _i : 0}))`),
      make("H", "H", 0, 359, 1, "linear-gradient(to right in lch longer hue, lch(90% 75% 0), lch(90% 75% 0))"),
      alphaControl
    );
    const cRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-c');
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const L = channelSignals.L.value || "50";
      const C = channelSignals.C.value || "0";
      const H = channelSignals.H.value || "0";
      if (cRange) {
        cRange.style.backgroundImage = `linear-gradient(in lch to right, lch(${L}% 1% ${H}), lch(${L}% 100% ${H}))`;
      }
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in lch, lch(${L}% ${C}% ${H} / 0%), lch(${L}% ${C}% ${H} / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "hsl") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("H", "H", 0, 359, 1, "linear-gradient(to right in hsl longer hue, hsl(0 100% 50%), hsl(360 100% 50%))"),
      make("S", "S", 0, 100, 1, `linear-gradient(in hsl to right, hsl(${(_j = ch.H) != null ? _j : 0} 0% ${(_k = ch.L) != null ? _k : 50}% / 100%), hsl(${(_l = ch.H) != null ? _l : 0} 100% ${(_m = ch.L) != null ? _m : 50}% / 100%))`),
      make("L", "L", 0, 100, 1, `linear-gradient(in oklab to right, hsl(${(_n = ch.H) != null ? _n : 0} ${(_o = ch.S) != null ? _o : 100}% 0%), hsl(${(_p = ch.H) != null ? _p : 0} ${(_q = ch.S) != null ? _q : 100}% 100%))`),
      alphaControl
    );
    const sRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-s');
    const lRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-l');
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const H = channelSignals.H.value || "0";
      const S = channelSignals.S.value || "100";
      const L = channelSignals.L.value || "50";
      if (sRange) {
        sRange.style.backgroundImage = `linear-gradient(in hsl to right, hsl(${H} 0% ${L}% / 100%), hsl(${H} 100% ${L}% / 100%))`;
      }
      if (lRange) {
        lRange.style.backgroundImage = `linear-gradient(in oklab to right, hsl(${H} ${S}% 0%), hsl(${H} ${S}% 100%))`;
      }
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in hsl, hsl(${H} ${S}% ${L}% / 0%), hsl(${H} ${S}% ${L}% / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "hwb") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("H", "H", 0, 359, 1, "linear-gradient(to right in hsl longer hue, hsl(0 100% 50%), hsl(360 100% 50%))"),
      make("W", "W", 0, 100, 1, "linear-gradient(to right in oklab, #fff0, #fff)", "black"),
      make("B", "B", 0, 100, 1, "linear-gradient(to right in oklab, #0000, #000)", "white"),
      alphaControl
    );
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const H = channelSignals.H.value || "0";
      const W = channelSignals.W.value || "0";
      const B = channelSignals.B.value || "0";
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in hwb, hwb(${H} ${W}% ${B}% / 0%), hwb(${H} ${W}% ${B}% / 100%)), var(--checker)`;
      }
    }));
  } else if (space === "srgb" || space === "hex") {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("R", "R", 0, 100, 1, "linear-gradient(to right in oklab, #f000, #f00)", "black"),
      make("G", "G", 0, 100, 1, "linear-gradient(to right in oklab, #0f00, #0f0)", "black"),
      make("B", "B", 0, 100, 1, "linear-gradient(to right in oklab, #00f0, #00f)", "black"),
      alphaControl
    );
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const R = channelSignals.R.value || "0";
      const G = channelSignals.G.value || "0";
      const B = channelSignals.B.value || "0";
      if (alphaRange) {
        alphaRange.style.background = `linear-gradient(to right in srgb, rgb(${R}% ${G}% ${B}% / 0%), rgb(${R}% ${G}% ${B}% / 100%)), var(--checker)`;
      }
    }));
  } else if (isRGBLike(space)) {
    const alphaControl = make("A", "ALP", 0, 100, 1);
    if (__privateGet(this, _noAlpha).value) alphaControl.style.display = "none";
    __privateGet(this, _controls).append(
      make("R", "R", 0, 100, 1, "linear-gradient(to right in oklab, #f000, #f00)", "black"),
      make("G", "G", 0, 100, 1, "linear-gradient(to right in oklab, #0f00, #0f0)", "black"),
      make("B", "B", 0, 100, 1, "linear-gradient(to right in oklab, #00f0, #00f)", "black"),
      alphaControl
    );
    const alphaRange = __privateGet(this, _controls).querySelector('input[type="range"].ch-alp');
    __privateSet(this, _controlsEffectCleanup, E(() => {
      const R = channelSignals.R.value || "0";
      const G = channelSignals.G.value || "0";
      const B = channelSignals.B.value || "0";
      if (alphaRange) {
        const c0 = gencolor(space, { ...ch, R, G, B, ALP: "0" });
        const c12 = gencolor(space, { ...ch, R, G, B, ALP: "100" });
        alphaRange.style.background = `linear-gradient(to right, ${c0}, ${c12}), var(--checker)`;
      }
    }));
  }
  __privateSet(this, _controlsUpdate, (newCh) => {
    r(() => updaters.forEach((update) => update(newCh)));
  });
};
// Sync existing control inputs from the current value without rebuilding the
// DOM — called on every area-picker change, including per-move during drags
updateControls_fn = function() {
  if (!__privateGet(this, _controlsUpdate)) {
    __privateMethod(this, _ColorInput_instances, renderControls_fn).call(this);
    return;
  }
  try {
    const { ch } = parseIntoChannels(__privateGet(this, _space2).value, __privateGet(this, _value).value);
    __privateGet(this, _controlsUpdate).call(this, ch);
  } catch {
  }
};
// Form-associated custom element (HTML § 4.13.7): takes part in <form>
// submission, FormData, reset, disabled <fieldset>s, and <label for>.
__publicField(ColorInput, "formAssociated", true);
customElements.define("color-input", ColorInput);
export {
  ColorInput
};
//# sourceMappingURL=index.js.map
