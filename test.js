function compactCurrency(currency, precision = 2) {
  const res = currency.toLocaleString("en-Us", {
    maximumFractionDigits: precision,
    minimumFractionDigits: precision,
  });

  console.log(res.length, res);
  // will always match
  const match = res.match(`(\\d{1,3}[,.]\\d{${precision}})`);

  return match;
}

console.log(compactCurrency(0.004890348901, 2));
let b = 100.01;
console.log(b.toFixed(1));
