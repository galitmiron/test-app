// --- Counter ---
let count = 0;

const counterEl = document.getElementById("counter");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function renderCounter() {
  counterEl.textContent = String(count);
}

incBtn.addEventListener("click", () => { count += 1; renderCounter(); });
decBtn.addEventListener("click", () => { count -= 1; renderCounter(); });
resetBtn.addEventListener("click", () => { count = 0; renderCounter(); });

renderCounter();

// --- Mini business calculator ---
const priceEl = document.getElementById("price");
const clientsPerDayEl = document.getElementById("clientsPerDay");
const daysPerMonthEl = document.getElementById("daysPerMonth");
const modelEl = document.getElementById("model");
const fixedWrap = document.getElementById("fixedWrap");
const fixedCostPerDayEl = document.getElementById("fixedCostPerDay");
const monthlyIncomeEl = document.getElementById("monthlyIncome");
const monthlyHintEl = document.getElementById("monthlyHint");

function n(v) {
  const x = Number(v);
  return Number.isFinite(x) ? x : 0;
}

function fmtILS(x) {
  return new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 0
  }).format(x);
}

function calc() {
  const price = n(priceEl.value);
  const clients = n(clientsPerDayEl.value);
  const days = n(daysPerMonthEl.value);
  const model = modelEl.value;

  const gross = price * clients * days;

  let net = gross;
  let hint = `ברוטו: ${fmtILS(gross)} בחודש`;

  if (model === "split") {
    net = gross * 0.5;
    hint += ` • חלוקה 50/50 → נטו: ${fmtILS(net)}`;
  } else {
    const fixedPerDay = n(fixedCostPerDayEl.value);
    const cost = fixedPerDay * days;
    net = gross - cost;
    hint += ` • קבוע: ${fmtILS(cost)} בחודש → נטו: ${fmtILS(net)}`;
  }

  monthlyIncomeEl.textContent = fmtILS(net);
  monthlyHintEl.textContent = hint;
}

function toggleModel() {
  const isFixed = modelEl.value === "fixed";
  fixedWrap.style.display = isFixed ? "grid" : "none";
  calc();
}

[priceEl, clientsPerDayEl, daysPerMonthEl, modelEl, fixedCostPerDayEl].forEach(el => {
  el.addEventListener("input", calc);
  el.addEventListener("change", calc);
});

modelEl.addEventListener("change", toggleModel);

toggleModel();
calc();
