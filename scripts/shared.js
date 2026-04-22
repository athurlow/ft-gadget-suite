(function (root) {
  function qubitsPerPatch(d) {
    return (2 * d - 1) * (2 * d - 1);
  }

  function logicalError(d, p) {
    var exp = Math.floor((d + 1) / 2);
    return 0.1 * Math.pow(p / 0.01, exp);
  }

  function injectionError(p) {
    return 35 * p * p * p;
  }

  function fmt(x) {
    if (x === 0) return "0";
    if (!isFinite(x)) return "∞";
    if (x >= 1000 || x < 0.01) {
      var exp = Math.floor(Math.log10(x));
      var mant = x / Math.pow(10, exp);
      return mant.toFixed(2) + "e" + exp;
    }
    return x.toFixed(3);
  }

  function fmtInt(x) {
    if (x >= 1e6) {
      var exp = Math.floor(Math.log10(x));
      var mant = x / Math.pow(10, exp);
      return mant.toFixed(2) + "e" + exp;
    }
    return Math.round(x).toLocaleString();
  }

  root.FTGadgets = {
    qubitsPerPatch: qubitsPerPatch,
    logicalError: logicalError,
    injectionError: injectionError,
    fmt: fmt,
    fmtInt: fmtInt
  };
})(window);
