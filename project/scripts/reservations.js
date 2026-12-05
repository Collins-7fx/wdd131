// Party size options: 1 to 10 guests
const guestSelect = document.getElementById("guests");

for (let count = 1; count <= 10; count++) {
  const option = document.createElement("option");
  option.value = count;
  option.textContent = count === 1 ? "1 guest" : `${count} guests`;
  guestSelect.appendChild(option);
}

// Block dates in the past
const dateInput = document.getElementById("date");
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;