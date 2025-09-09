// console.log("hlw green earth");
// const allTreesCategories = document.getElementById("allTreesCategories");
const categoryContainer = document.getElementById("categoriContainer");
const cardContainer = document.getElementById("cardContatiner");
const addToCartContainer = document.getElementById("addToCartContainer");
const totalPriceSpan = document.getElementById("TotalPrice");
const openModalButton = document.getElementById("openModalBtn");
const modalContainer = document.getElementById("modalContainer");
const cardDetailsModal = document.getElementById("cardDetailsModal");
const alltreesContainer = document.getElementById("alltreesContainer");

let addToCart = [];
const loadingAllTrees = () => {
  const url = "https://openapi.programming-hero.com/api/plants";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const plants = data.plants;
      console.log(plants);
      displayTrees(plants);
    });
};

const displayTrees = (plants) => {
  const alltreesContainer = document.getElementById("alltreesContainer");
  alltreesContainer.innerHTML = ""; // Clear previous content

  plants.forEach((plant) => {
    alltreesContainer.innerHTML += `
      <div class="border border-gray-200 shadow p-4 rounded-lg mb-4">
        <img class="w-full h-48 md:h-56 object-cover" src="${plant.image}" alt="${plant.name}" />
        <div>
          <h1 onclick="openModal(${plant.id})" class="heading font-bold text-2xl mt-4 cursor-pointer">
            ${plant.name}
          </h1>                      
          <p>${plant.description}</p>
          <p>Category: ${plant.category}</p>
          <div class="flex justify-between items-center mt-3">
            <button class="btn bg-green-300 text-white rounded-lg">Fruit Tree</button>
            <p class="price">Taka <span>${plant.price}</span></p>
          </div>
        </div>
        <button class="btn bg-green-600 text-white rounded-lg w-full mt-4">
          Add to Cart
        </button>
      </div>
    `;
  });
};

const loadingCategory = () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const categories = data.categories;
      //   console.log(categories);
      displaybyCategory(categories);
    });
};
const displaybyCategory = (categories) => {
  //   console.log(categories);
  categoryContainer.innerHTML = "";
  categories.forEach((cat) => {
    // console.log(cat);
    categoryContainer.innerHTML += `<div> <li id="${cat.id}" class=" hover:bg-green-600 cursor-pointer">${cat.category_name}</li></div>`;
  });
  categoryContainer.addEventListener("click", (e) => {
    // console.log(e.target);
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("bg-green-600");
    });
    if (e.target.localName === "li") {
      // console.log(e.target);
      e.target.classList.add("bg-green-600");
      diplayLoading();
      loadingCard(e.target.id);
    }
  });
};

const loadingCard = (id) => {
  const url = id?`https://openapi.programming-hero.com/api/category/${id}`:"https://openapi.programming-hero.com/api/plants";
  // console.log(plants);
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data);
      const allplants = data.plants;
      displayPlants(allplants);
    });
};
const displayPlants = (allplants) => {
  // console.log(allplants);
  cardContainer.innerHTML = "";
  allplants.forEach((plant) => {
    // console.log(plant);
    cardContainer.innerHTML += `<div
"border border-gray-200 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
        >
          <img class="w-full h-48 md:h-56 object-cover rounded-lg" src="${plant.image}" alt="" />
          <div>
            <h1
            onclick="openModal(${plant.id})"
               class="heading font-bold text-2xl mt-4 cursor-pointer"
>
                                                     ${plant.name}
</h1>                      
            <p>
                ${plant.description}
}
            </p>
            <p>${plant.category}</p>
            <div class="flex justify-between items-center mt-3">
              <button class="btn bg-green-300 text text-white rounded-lg">
                Fruit Tree
              </button>
              <p class="price">Taka <span>${plant.price}</span></p>

            </div>
          </div>
          <button
            class="btn bg-green-600 text text-white rounded-lg w-full mt-4"
          >
            Add to Cart
          </button>
        </div>`;
  });
};
cardContainer.addEventListener("click", (e) => {
  // console.log(e.target.parentNode.children[1]);
  if (e.target.innerText === "Add to Cart") {
    // console.log("baa baa black sheep");
    handleAddToCart(e);
  }

  // if (e.target.innerText.trim() === plant.name) {
  //   console.log("button click");
  // }
});

const handleAddToCart = (e) => {
  const name = e.target.parentNode.querySelector("h1").innerText;
  const priceText = e.target.parentNode.querySelector(".price span").innerText;
  const price = Number(priceText);

  addToCart.push({ name, price });
  displayAddToCart(addToCart);
};

const displayAddToCart = (plants) => {
  // console.log(plants);
  addToCartContainer.innerHTML = "";
  let total = 0;
  plants.forEach((plant) => {
    total += Number(plant.price);
    // console.log(plant);
    // console.log(total);
    addToCartContainer.innerHTML += `<div class="flex justify-between "><div><h1>${plant.name}</h1>
  <p class="price">Taka<span>${plant.price}</span></p></div>
  <div><p onclick="handleDeleteButton('${plant.id}')" class="cursor-pointer" ><i class="fa-solid fa-trash"></i></p></div>
  </div>`;
  });

  totalPriceSpan.innerText = total;
};
addToCartContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = e.target.getAttribute("data-index");
    addToCart.splice(index, 1);
    displayAddToCart();
  }
});

const openModal = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const plant = data.plants;

      modalContainer.innerHTML = `
        <h2 class="text-2xl font-bold">${plant.name}</h2>
        <p class="text-gray-600 mt-2">${plant.description}</p>
        <img src="${plant.image}" alt="${plant.name}" class="rounded-md shadow my-3">
        <p class="text-lg font-semibold">Price: ${plant.price}</p>
      `;

      cardDetailsModal.showModal();
    });
};
// display loading ...//
const diplayLoading = () => {
  cardContainer.innerHTML = `<div>...</div>`;
};

loadingCategory("1");
loadingCard()
