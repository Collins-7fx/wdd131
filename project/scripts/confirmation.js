const params = new URLSearchParams(window.location.search);
const details = document.getElementById("details");

const fields = [
  ["Name", params.get("fullname")],
  ["Phone", params.get("phone")],
  ["Email", params.get("email")],
  ["Date", params.get("date")],
  ["Time", params.get("time")],
  ["Guests", params.get("guests")],
  ["Seating", params.get("seating")],
  ["Occasion", params.getAll("occasion").join(", ")],
  ["Requests", params.get("notes")]
];

fields.forEach(([label, value]) => {
  if (value) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    details.append(term, description);
  }
});

let reservationCount = Number(localStorage.getItem("reservationCount")) || 0;
reservationCount++;
localStorage.setItem("reservationCount", reservationCount);
document.getElementById("count").textContent = reservationCount;