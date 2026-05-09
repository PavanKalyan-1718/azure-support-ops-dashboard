const metrics = [
  ["Tickets", 128],
  ["Avg Response", "21m"],
  ["Resolved", "93%"],
  ["Open P1", 2],
];

const queueMix = [
  { label: "P1 Critical", value: 2 },
  { label: "P2 High", value: 11 },
  { label: "P3 Normal", value: 24 },
  { label: "Waiting on Customer", value: 9 },
];

const weeklyTrend = [
  "Mon: 14 resolved incidents",
  "Tue: 19 resolved incidents",
  "Wed: 17 resolved incidents",
  "Thu: 22 resolved incidents",
  "Fri: 16 resolved incidents",
];

document.getElementById("cards").innerHTML = metrics
  .map(([label, value]) => `<article class="card"><span>${label}</span><strong>${value}</strong></article>`)
  .join("");

document.getElementById("queue").innerHTML = queueMix
  .map((item) => `<div class="pill"><strong>${item.value}</strong> ${item.label}</div>`)
  .join("");

document.getElementById("trend").innerHTML = weeklyTrend
  .map((item) => `<div class="trend-row">${item}</div>`)
  .join("");
