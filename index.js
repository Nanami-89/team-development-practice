function plus(n1, n2) {
  return n1 + n2;
}

function f3(a, b) {
  if (a === "test" && b !== "temp") {
    return b;
  } else {
    return " " + b + "random text";
  }
}

// 修正前: var totalnumberOf_catIn_tokyo_atLastYear = 0;
// ──> var は古い書き方なので let または const に。命名もスネークケース（_）が混ざっているので、綺麗なキャメルケースにします。
// ただし、次のESLintの「12文字以内」のルールがあるので、ここでは名前自体をギュッと短くスマートにする必要があります。
const catCount = 0;
