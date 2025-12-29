const btnEl = document.getElementById("calculate");
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const totalSpan = document.getElementById("total");

function calculateTotal() {
  const billValue = Number(billInput.value);
  const tipValue = Number(tipInput.value);

  if (billValue <= 0 || tipValue < 0) {
    totalSpan.innerText = "Invalid input";
    return;
  }

  const totalValue = billValue * (1 + tipValue / 100);
  totalSpan.innerText = totalValue.toFixed(2);
}

btnEl.addEventListener("click", calculateTotal);
