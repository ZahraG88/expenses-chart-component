const graphContainer = document.querySelector(".graph__container");
const chart = graphContainer.querySelector(".chart");

let chartArray = [];

async function fetchData() {
  await fetch("data.json")
    .then((res) => res.json())
    .then((data) => {
      chartArray = data;
      console.log(chartArray);
    });
}

const displayData = async () => {
  await fetchData();
  const maxAmount = Math.max(...chartArray.map((c) => c.amount));

  chart.innerHTML = chartArray
    .map((chart) => {
      const isMax = chart.amount === maxAmount;
      return `
        <div class="spendingDay">
            <span class="amount">$${chart.amount}</span>
            <div class="daychart ${isMax ? "highest" : ""}"data-amount="${chart.amount}"></div>
            <span class="day">${chart.day}</span>
          </div>
      `;
    })
    .join("");
  setChartHeights();
};

function setChartHeights() {
  document.querySelectorAll(".daychart").forEach((bar) => {
    const spendingDay = bar.closest(".spendingDay");
    const amountDisplay = spendingDay.querySelector(".amount");

    bar.style.height = `${bar.dataset.amount * 2.5}px`;
    bar.addEventListener("mouseover", (e) => {
      bar.classList.add("active");
      amountDisplay.classList.add("active");
    });
    bar.addEventListener("mouseout", (e) => {
      bar.classList.remove("active");
      amountDisplay.classList.remove("active");
    });
  });
}

displayData();

// function addElement(dayValue, amountValue) {
//   const spendingDay = document.createElement("div");

//   const amountSpan = document.createElement("span");
//   const daySpan = document.createElement("span");
//   const dayChartDiv = document.createElement("div");

//   amountSpan.textContent = amountValue;
//   daySpan.textContent = dayValue;

//   spendingDay.appendChild(daySpan);
//   spendingDay.appendChild(amountSpan);
//   spendingDay.appendChild(dayChartDiv);

//   const currentDiv = document.getElementById("div1");
//   currentDiv.appendChild(spendingDay);
// }
