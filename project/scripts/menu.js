const dishes = [
  { name: "Kelewele", category: "starters", price: 35, vegetarian: false,
    description: "Ripe plantain cubes tossed in ginger and spice, fried until golden." },
  { name: "Chicken Kebab", category: "starters", price: 45, vegetarian: false,
    description: "Grilled chicken skewers rubbed with suya spice and served with onions." },
  { name: "Jollof Rice with Chicken", category: "mains", price: 85, vegetarian: false,
    description: "Smoky tomato rice served with grilled chicken and salad." },
  { name: "Banku and Tilapia", category: "mains", price: 95, vegetarian: false,
    description: "Fermented corn dough with grilled tilapia and fresh pepper sauce." },
  { name: "Fufu with Light Soup", category: "mains", price: 90, vegetarian: false,
    description: "Pounded cassava and plantain in a peppery goat meat soup." },
  { name: "Red Red", category: "mains", price: 65, vegetarian: true,
    description: "Black-eyed pea stew in palm oil with fried plantain." },
  { name: "Fried Plantain", category: "sides", price: 25, vegetarian: true,
    description: "Sweet ripe plantain, fried until caramelized." },
  { name: "Kenkey and Shito", category: "sides", price: 20, vegetarian: false,
    description: "Fermented corn dumpling with spicy black pepper sauce." },
  { name: "Sobolo", category: "drinks", price: 20, vegetarian: false,
    description: "Chilled hibiscus drink spiced with ginger and cloves." },
  { name: "Fresh Pineapple Juice", category: "drinks", price: 25, vegetarian: false,
    description: "Freshly pressed, with no added sugar." },
  { name: "Bofrot", category: "desserts", price: 30, vegetarian: false,
    description: "Soft, golden Ghanaian doughnuts dusted with sugar." }
];

const itemsContainer = document.getElementById("items");
const filterButtons = document.querySelectorAll(".filter");

function createDishCard(dish) {
  const card = document.createElement("article");
  card.className = "item";

  card.innerHTML = `
    <div class="item-top">
      <h2>${dish.name}</h2>
      <p class="price">GH&#8373;${dish.price}</p>
    </div>
    <p>${dish.description}</p>
    ${dish.vegetarian ? '<p class="tag">Vegetarian</p>' : ""}
  `;

  return card;
}

function displayDishes(list) {
  itemsContainer.innerHTML = "";

  list.forEach((dish) => {
    itemsContainer.appendChild(createDishCard(dish));
  });
}

function filterDishes(filter) {
  if (filter === "all") {
    return dishes;
  }

  if (filter === "vegetarian") {
    return dishes.filter((dish) => dish.vegetarian);
  }

  return dishes.filter((dish) => dish.category === filter);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((other) => {
      other.classList.remove("active");
      other.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    displayDishes(filterDishes(button.dataset.filter));
  });
});

displayDishes(dishes);