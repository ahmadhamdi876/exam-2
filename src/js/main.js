const area = document.querySelector(".area");

const btnsMeals = document.querySelector(".btn-meals");

const display = document.querySelector(".display");

const p = document.querySelector(".p");

const mealsPage = document.querySelector(".meals-page");

const productsSection = document.getElementById("products-section");
const foodLogSection = document.getElementById("foodlog-section");

const homeBtn = document.querySelector(".Meals-Recipes");
const productBtn = document.querySelector(".Product-Scanner");
const foodlogBtn = document.querySelector(".Food-Log");

homeBtn.addEventListener("click", function () {
  mealsPage.classList.remove("hidden");
  productsSection.classList.add("hidden");
  foodLogSection.classList.add("hidden");

  homeBtn.classList.add("bg-emerald-50", "text-emerald-700");
  productBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  foodlogBtn.classList.remove("bg-emerald-50", "text-emerald-700");
});
productBtn.addEventListener("click", function () {
  mealsPage.classList.add("hidden");
  productsSection.classList.remove("hidden");
  foodLogSection.classList.add("hidden");
  homeBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  productBtn.classList.add("bg-emerald-50", "text-emerald-700");
  foodlogBtn.classList.remove("bg-emerald-50", "text-emerald-700");
});
foodlogBtn.addEventListener("click", function () {
  mealsPage.classList.add("hidden");
  productsSection.classList.add("hidden");
  foodLogSection.classList.remove("hidden");
  homeBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  productBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  foodlogBtn.classList.add("bg-emerald-50", "text-emerald-700");
});

let areasData = [];

async function getAreas() {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
  );

  const data = await response.json();

  areasData = data.results;
}

async function start() {
  await getAreas();

  displayAreas();
}

function displayAreas() {
  let cat = "";
  for (let i = 0; i < 10; i++) {
    cat += `
<button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all area-btn"
              data-area="${areasData[i].name}"
            >
              ${areasData[i].name}
            </button>

`;
  }

  area.innerHTML += cat;
}

start();

let cate = [];

async function categroy() {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
  );

  const data = await response.json();

  cate = data.results;
}

async function start2() {
  await categroy();
  displayNames();
}
function displayNames() {
  let cat = "";
  for (let i = 0; i < 12; i++) {
    cat += `

 <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group category-btn"
              data-category="${cate[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${cate[i].name}</h3>
                </div>
              </div>
            </div>


`;
  }

  btnsMeals.innerHTML += cat;
}
start2();

let meal = [];
async function meals() {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/random?count=25",
  );

  const data = await response.json();

  let mealss = data.results;

  meal = mealss;
}
async function start3() {
  await meals();

  displayMeals();
}

function displayMeals() {
  let cat = "";
  for (let i = 0; i < 25; i++) {
    cat += `
    <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group recipe-card"
              data-meal-id="${meal[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal[i].thumbnail}"
                  alt="${meal[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${meal[i].category} 
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                       ${meal[i].area || "USA"} 
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                      ${meal[i].name} 
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                   
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${meal[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal[i].area || "USA"} 
                  </span>
                </div>
              </div>
            </div>
 
 `;
  }
  display.innerHTML = cat;
}

start3();

const categoriesContainer = document.querySelector(".categories-container");

let filter = [];
async function getMealsByCategory(categoryName) {
  const response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}`,
  );

  const data = await response.json();

  filter = data.results;

  displayFilter();
}

categoriesContainer.addEventListener("click", function (e) {
  const button = e.target.closest(".category-btn");

  if (button) {
    const categoryName = button.dataset.category;

    getMealsByCategory(categoryName);
  }
});

function displayFilter() {
  let cat = "";

  for (let i = 0; i < filter.length; i++) {
    cat += `
    <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group recipe-card"
              data-meal-id="${filter[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${filter[i].thumbnail} "
                  alt="alt="${filter[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${filter[i].category} 
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                       ${filter[i].area || "USA"} 
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                      ${filter[i].name} 
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                   
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${filter[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${filter[i].area || "USA"} 
                  </span>
                </div>
              </div>
            </div>
 
 `;
  }

  display.innerHTML = cat;
}

let places = [];
async function getMealsByAreaNames(areaName) {
  const response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?area=${areaName}`,
  );

  const data = await response.json();
  filter = data.results;

  if (filter.length === 0) {
    display.innerHTML = `
            <h1 class="text-center text-2xl font-bold  ee py-20">
                No Data To Show
            </h1>
        `;
    return;
  }

  displayFilter();
}

area.addEventListener("click", function (e) {
  const button = e.target.closest(".area-btn");

  if (button) {
    const areaName = button.dataset.area;

    getMealsByAreaNames(areaName);
  }
});

const searchInput = document.querySelector(".search");

function search() {
  console.log(meal);

  console.log("hello");

  let se = searchInput.value;

  let cat = "";

  for (let i = 0; i < meal.length; i++) {
    if (meal[i].category.toLowerCase().includes(se.toLowerCase())) {
      cat += `
    <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group recipe-card"
              data-meal-id="${meal[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal[i].thumbnail}"
                  alt="${meal[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${meal[i].category} 
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                       ${meal[i].area || "USA"} 
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                      ${meal[i].name} 
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                   
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${meal[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal[i].area || "USA"} 
                  </span>
                </div>
              </div>
            </div>
 
 `;
    }
    if (cat === "") {
      display.innerHTML = `
            <h1 class="text-center text-2xl font-bold  ee py-20">
                No Data To Show
            </h1>
        `;
    } else {
      display.innerHTML = cat;
    }
  }
}

searchInput.addEventListener("input", search);

display.addEventListener("click", function (e) {
  const card = e.target.closest(".recipe-card");

  if (card) {
    const mealId = card.dataset.mealId;

    detalis(mealId);
  }
});

async function detalis(id) {
  let respons = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
  let data = await respons.json();
  let data2 = await data.result;

  const nutrition = await getNutrition(data2);

  displayDetalis(data2, nutrition);
}

async function getNutrition(data2) {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "ahf2MrYtt5FbJPf4ap8ICSoGEGdNVkoA9N7hT87h",
      },
      body: JSON.stringify({
        recipeName: data2.name,

        ingredients: data2.ingredients.map(function (item) {
          return `${item.measure} ${item.ingredient}`;
        }),
      }),
    },
  );

  const data = await response.json();

  return data.data;
}

function displayIngredients(ingredients) {
  let ingredientsHTML = "";

  for (let i = 0; i < ingredients.length; i++) {
    let parts = ingredients[i].original.split(" ");
    let measure = parts.slice(0, 2).join(" ");
    let ingredient = parts.slice(2).join(" ");

    ingredientsHTML += `
               <div
        class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
      >
        <input
          type="checkbox"
          class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
        />

        <span class="text-gray-700">
          <span class="font-medium text-gray-900">
            ${measure}
          </span>
          ${ingredient}
        </span>
      </div>
        `;
  }

  return ingredientsHTML;
}
function displayInstructions(instructions) {
  let instructionsHTML = "";

  for (let i = 0; i < instructions.length; i++) {
    instructionsHTML += `
               <div
        class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
      >
        <div
          class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
        >
          ${i + 1}
        </div>

        <p class="text-gray-700 leading-relaxed pt-2">
          ${instructions[i]}
        </p>
      </div>
        `;
  }

  return instructionsHTML;
}

function getYoutubeEmbedUrl(url) {
  if (!url) return "";

  let videoId = "";

  if (url.includes("watch?v=")) {
    videoId = url.split("watch?v=")[1].split("&")[0];
  } else if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
}
const backe = document.querySelector(".back");

function displayDetalis(data2, nutrition) {
  const youtubeUrl = getYoutubeEmbedUrl(data2.youtube);

  mealsPage.innerHTML = `
     <section id="meal-details" class="px-8 py-8 bg-gray-50 a">
        <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${data2.thumbnail}"
                alt="${data2.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${data2.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${data2.area || "Unknown"}</span
                  >
                  
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                ${data2.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>|
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutrition.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories"> ${nutrition.perServing.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${nutrition.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                 ${displayIngredients(nutrition.ingredients)}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                     ${displayInstructions(data2.instructions)}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${youtubeUrl}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutrition.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width:${nutrition.perServing.protein / 1.5}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width:${nutrition.perServing.carbs / 3}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width:${nutrition.perServing.fat / 1.5}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${nutrition.perServing.fiber / 1.5}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${nutrition.perServing.sugar / 1.5}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">${nutrition.perServing.protein / 4}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">${nutrition.perServing.carbs / 4}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">calusum</span>
                        <span class="font-medium">${nutrition.perServing.fat / 4 || nutrition.perServing.cholesterol}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">${nutrition.perServing.fiber / 4 || nutrition.perServing.sodium}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  `;
  backe.classList.remove("hidden");

  document
    .querySelector("#log-meal-btn")
    .addEventListener("click", function () {
      showLogMealModal(data2, nutrition);
    });
}
 console.log( document.querySelector("#back-to-meals-btn"));
 



let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

if (localStorage.getItem("foodLog") === null) {
  foodLog = [];
} else {
  foodLog = JSON.parse(localStorage.getItem("foodLog"));
  displayFoodLog();

  displayTodayNutrition();
  displayWeeklyOverview();

  displayWeeklyStats();
}

function showLogMealModal(meal, nutrition) {
  let servings = 1;

  mealsPage.innerHTML += `
        <div
            id="log-meal-modal"
            class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
            <div class="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">

                <div class="flex items-center gap-4 mb-6">

                    <img
                        src="${meal.thumbnail}"
                        alt="${meal.name}"
                        class="w-16 h-16 rounded-xl object-cover"
                    >

                    <div>
                        <h2 class="text-xl font-bold text-gray-900">
                            Log This Meal
                        </h2>

                        <p class="text-sm text-gray-500">
                            ${meal.name}
                        </p>
                    </div>

                </div>

                <h3 class="font-semibold mb-3">
                    Number of Servings
                </h3>

                <div class="flex items-center gap-3 mb-6">

                    <button
                        id="decrease-serving"
                        class="w-10 h-10 rounded-lg bg-gray-100 font-bold text-xl"
                    >
                        −
                    </button>

                    <span
                        id="serving-count"
                        class="w-20 h-10 flex items-center justify-center border rounded-lg font-bold"
                    >
                        1
                    </span>

                    <button
                        id="increase-serving"
                        class="w-10 h-10 rounded-lg bg-gray-100 font-bold text-xl"
                    >
                        +
                    </button>

                </div>

                <div class="bg-emerald-50 rounded-xl p-4 mb-6">

                    <p class="text-sm text-gray-500 mb-3">
                        Estimated nutrition per serving:
                    </p>

                    <div class="grid grid-cols-4 gap-2 text-center">

                        <div>
                            <p
                                id="modal-calories"
                                class="font-bold text-emerald-600"
                            >
                                ${nutrition.perServing.calories}
                            </p>
                            <span class="text-xs text-gray-500">
                                Calories
                            </span>
                        </div>

                        <div>
                            <p
                                id="modal-protein"
                                class="font-bold text-blue-500"
                            >
                                ${nutrition.perServing.protein}g
                            </p>
                            <span class="text-xs text-gray-500">
                                Protein
                            </span>
                        </div>

                        <div>
                            <p
                                id="modal-carbs"
                                class="font-bold text-orange-500"
                            >
                                ${nutrition.perServing.carbs}g
                            </p>
                            <span class="text-xs text-gray-500">
                                Carbs
                            </span>
                        </div>

                        <div>
                            <p
                                id="modal-fat"
                                class="font-bold text-purple-500"
                            >
                                ${nutrition.perServing.fat}g
                            </p>
                            <span class="text-xs text-gray-500">
                                Fat
                            </span>
                        </div>

                    </div>

                </div>

                <div class="flex gap-3">

                    <button
                        id="cancel-log-meal"
                        class="flex-1 py-3 bg-gray-100 rounded-xl font-semibold"
                    >
                        Cancel
                    </button>

                    <button
                        id="confirm-log-meal"
                        class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold"
                    >
                        Log Meal
                    </button>

                </div>

            </div>
        </div>
    `;

  document
    .querySelector("#decrease-serving")
    .addEventListener("click", function () {
      if (servings > 1) {
        servings--;

        updateNutritionModal(servings, nutrition);
      }
    });

  document
    .querySelector("#increase-serving")
    .addEventListener("click", function () {
      if (servings < 10) {
        servings++;

        updateNutritionModal(servings, nutrition);
      }
    });

  document
    .querySelector("#cancel-log-meal")
    .addEventListener("click", function () {
      document.querySelector("#log-meal-modal").remove();
    });

  document
    .querySelector("#confirm-log-meal")
    .addEventListener("click", function () {
      console.log("Meal logged:", {
        meal: meal.name,
        servings: servings,
      });

      document.querySelector("#log-meal-modal").remove();
    });

  document
    .querySelector("#confirm-log-meal")
    .addEventListener("click", function () {
      const totalCalories = Math.round(
        nutrition.perServing.calories * servings,
      );

      const loggedMeal = {
        id: meal.id,
        name: meal.name,
        thumbnail: meal.thumbnail,
        servings: servings,
        calories: nutrition.perServing.calories,
        protein: Math.round(nutrition.perServing.protein * servings),
        carbs: Math.round(nutrition.perServing.carbs * servings),
        fat: Math.round(nutrition.perServing.fat * servings),
        time: new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }),
        date: new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        }),

        loggedAt: new Date().toISOString(),
      };
      foodLog.push(loggedMeal);

      localStorage.setItem("foodLog", JSON.stringify(foodLog));

      const model = document.querySelector("#log-meal-modal");
      if (model) {
        model.remove();
      }

      showMealLoggedModal(meal, totalCalories, servings);

      displayFoodLog();

      displayTodayNutrition();

      displayWeeklyOverview();
      displayWeeklyStats();
    });
}

function updateNutritionModal(servings, nutrition) {
  document.querySelector("#serving-count").textContent = servings;
}

function showMealLoggedModal(meal, totalCalories, servings) {
  const servingText = servings === 1 ? "1 serving" : `${servings} servings`;

  mealsPage.innerHTML += `
        <div
            id="meal-logged-modal"
            class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
            <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl text-center p-8">

                <div
                    class="w-20 h-20 mx-auto mb-6 rounded-full border-4 border-green-200 flex items-center justify-center"
                >
                    <i class="fa-solid fa-check text-5xl text-green-400"></i>
                </div>

                <h2 class="text-3xl font-bold text-gray-700 mb-5">
                    Meal Logged!
                </h2>

                <p class="text-lg text-gray-600 leading-relaxed mb-2">
                    ${meal.name} (${servingText})
                    has been added to your daily log.
                </p>

                <p class="text-xl font-bold text-emerald-600">
                    +${totalCalories} calories
                </p>

            </div>
        </div>
    `;
  setTimeout(function () {
    document.querySelector("#meal-logged-modal")?.remove();
  }, 1000);
}

function displayFoodLog() {
  if (foodLog.length === 0) {
    document.querySelector("#logged-items-list").innerHTML = `
              <div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div>
                <div class="flex items-center gap-3  justify-center">

  
        `;
    document.querySelector(".scan").classList.remove("hidden");
    document.querySelector(".browse").classList.remove("hidden");
    return;
  }

  let cat = "";
  for (let i = 0; i < foodLog.length; i++) {
    cat += `

 <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4">

                <div class="flex items-center gap-4">

                    <img
                        src="${foodLog[i].thumbnail}"
                        alt="${foodLog[i].name}"
                        class="w-14 h-14 rounded-xl object-cover"
                    >

                    <div>
                        <h3 class="font-bold text-gray-900">
                            ${foodLog[i].name}
                        </h3>

                        <p class="text-sm text-gray-500">
                            ${foodLog[i].servings}
                            ${foodLog[i].servings === 1 ? "serving" : "servings"}
                            <span class="text-emerald-600">• Recipe</span>
                        </p>

                        <p class="text-xs text-gray-400">
                            ${foodLog[i].time}
                        </p>
                    </div>

                </div>

                <div class="flex items-center gap-4">

                    <div class="text-center">
                        <p class="font-bold text-emerald-600">
                            ${foodLog[i].calories}
                        </p>

                        <span class="text-xs text-gray-500">
                            kcal
                        </span>
                    </div>

                    <span>${foodLog[i].protein}g P</span>
                    <span>${foodLog[i].carbs}g C</span>
                    <span>${foodLog[i].fat}g F</span>
                    <button
                
                  class="text-red-500 hover:text-red-600 text-sm font-medium delete-foodlog"
                 data-index="${i}"
                >
                  <i class="fa-solid fa-trash mr-1"></i> 
                </button>
                </div>

            </div>
`;
  }

  document.querySelector(".clear-all").classList.remove("hidden");
  document.querySelector("#logged-items-list").innerHTML = cat;
  document.querySelector(".Logged-Items").innerHTML =
    ` Logged Items (${foodLog.length})`;
}

function deleteItems(i) {
  foodLog.splice(i, 1);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  displayFoodLog();

  displayTodayNutrition();
  displayWeeklyOverview();
  displayWeeklyStats();
}
document
  .querySelector("#logged-items-list")
  .addEventListener("click", function (e) {
    const deleteBtn = e.target.closest(".delete-foodlog");
    console.log(deleteBtn);

    if (deleteBtn) {
      const index = Number(deleteBtn.dataset.index);

      deleteItems(index);
    }
  });

function clearAll() {
  foodLog = [];

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  displayFoodLog();
  displayTodayNutrition();

  displayWeeklyOverview();
  displayWeeklyStats();
}

function showClearLogModal() {
  document.body.insertAdjacentHTML(
    "beforeend",
    `
        <div
            id="clear-log-modal"
            class="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4"
        >
            <div
                class="bg-white w-[512px] max-w-full rounded-lg shadow-2xl px-8 py-10 text-center"
            >

                <!-- Warning Icon -->
                <div
                    class="w-20 h-20 mx-auto mb-8 rounded-full border-4 border-orange-300 flex items-center justify-center"
                >
                    <span class="text-5xl text-orange-300 font-light">
                        !
                    </span>
                </div>

                <!-- Title -->
                <h2 class="text-3xl font-bold text-gray-700 mb-5">
                    Clear Today's Log?
                </h2>

                <!-- Description -->
                <p class="text-lg text-gray-500 mb-8">
                    This will remove all logged food items for today.
                </p>

                <!-- Buttons -->
                <div class="flex items-center justify-center gap-3 pb-4">

                    <button
                        id="confirm-clear-log"
                        class="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                    >
                        Yes, clear it!
                    </button>

                    <button
                        id="cancel-clear-log"
                        class="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                    >
                        Cancel
                    </button>

                </div>

            </div>
        </div>
        `,
  );

  document
    .querySelector("#confirm-clear-log")
    .addEventListener("click", function () {
      clearAll();

      document.querySelector("#clear-log-modal")?.remove();
    });

  document
    .querySelector("#cancel-clear-log")
    .addEventListener("click", function () {
      document.querySelector("#clear-log-modal")?.remove();
    });
}

document;
document.querySelector(".clear-all").addEventListener("click", function () {
  showClearLogModal();
});

document.querySelector(".scan").addEventListener("click", function () {
  mealsPage.classList.add("hidden");
  productsSection.classList.remove("hidden");
  foodLogSection.classList.add("hidden");

  homeBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  productBtn.classList.add("bg-emerald-50", "text-emerald-700");
  foodlogBtn.classList.remove("bg-emerald-50", "text-emerald-700");
});
document.querySelector(".browse").addEventListener("click", function () {
  mealsPage.classList.remove("hidden");
  productsSection.classList.add("hidden");
  foodLogSection.classList.add("hidden");

  homeBtn.classList.add("bg-emerald-50", "text-emerald-700");
  productBtn.classList.remove("bg-emerald-50", "text-emerald-700");
  foodlogBtn.classList.remove("bg-emerald-50", "text-emerald-700");
});

// function displayTodayDate() {
//     const today = new Date();
// console.log(today);

//     const dateToday = today.toLocaleDateString("en-US", {
//         weekday: "long",
//         month: "short",
//         day: "numeric"
//     });

//     console.log(dateToday);

//     document.querySelector("#foodlog-date").innerHTML = `
//         <p class="text-xl font-bold">
//             ${dateToday}
//         </p>
//     `;
// }
// displayTodayDate()

function displayTodayNutrition() {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let i = 0; i < foodLog.length; i++) {
    totalCalories += Number(foodLog[i].calories) || 0;
    totalProtein += Number(foodLog[i].protein) || 0;
    totalCarbs += Number(foodLog[i].carbs) || 0;
    totalFat += Number(foodLog[i].fat) || 0;
  }

  const caloriesPercent = Math.min((totalCalories / 2000) * 100, 100);
  const proteinPercent = Math.min((totalProtein / 50) * 100, 100);
  const carbsPercent = Math.min((totalCarbs / 250) * 100, 100);
  const fatPercent = Math.min((totalFat / 65) * 100, 100);

  document.querySelector(".today-nutrition").innerHTML = `
        
    <!-- Calories -->
    <div class="bg-emerald-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-gray-700">
                Calories
            </span>

            <span class="text-sm text-gray-500">
                ${totalCalories} / 2000 kcal
            </span>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
                class="bg-emerald-500 h-2.5 rounded-full"
                style="width: ${caloriesPercent}%"
            ></div>
        </div>
      <span>${Math.floor(caloriesPercent)}%</span>
    </div>


    <!-- Protein -->
    <div class="bg-blue-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-gray-700">
                Protein
            </span>

            <span class="text-sm text-gray-500">
                ${totalProtein} / 50 g
            </span>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
                class="bg-blue-500 h-2.5 rounded-full"
                style="width: ${proteinPercent}%"
            ></div>
        </div>
         <span>${Math.floor(proteinPercent)}%</span>
    </div>


    <!-- Carbs -->
    <div class="bg-orange-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-gray-700">
                Carbs
            </span>

            <span class="text-sm text-gray-500">
                ${totalCarbs} / 250 g
            </span>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
                class="bg-orange-500 h-2.5 rounded-full"
                style="width: ${carbsPercent}%"
            ></div>
        </div>
             <span>${Math.floor(carbsPercent)}%</span>
    </div>


    <!-- Fat -->
    <div class="bg-purple-50 rounded-xl p-4">
        <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-gray-700">
                Fat
            </span>

            <span class="text-sm text-gray-500">
                ${totalFat} / 65 g
            </span>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
                class="bg-purple-500 h-2.5 rounded-full"
                style="width: ${fatPercent}%"
            ></div>
        </div>
         <span>${Math.floor(fatPercent)}%</span>
    </div>
    `;
}

function displayWeeklyOverview() {
  const today = new Date();

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  let weekHTML = "";

  for (let i = 0; i < 7; i++) {
    const currentDay = new Date(startOfWeek);
    currentDay.setDate(startOfWeek.getDate() + i);

    let totalCalories = 0;
    let itemsCount = 0;

    for (let j = 0; j < foodLog.length; j++) {
      const mealDate = new Date(foodLog[j].loggedAt);

      if (
        mealDate.getFullYear() === currentDay.getFullYear() &&
        mealDate.getMonth() === currentDay.getMonth() &&
        mealDate.getDate() === currentDay.getDate()
      ) {
        totalCalories += Number(foodLog[j].calories) || 0;
        itemsCount++;
      }
    }

    const dayName = currentDay.toLocaleDateString("en-US", {
      weekday: "short",
    });

    const dayNumber = currentDay.getDate();

    weekHTML += `
            <div class="text-center py-4 rounded-xl">

                <p class="text-xs text-gray-500">
                    ${dayName}
                </p>

                <p class="text-sm font-semibold text-gray-900 mt-1">
                    ${dayNumber}
                </p>

                <p class="text-lg font-bold ${
                  totalCalories > 0 ? "text-emerald-600" : "text-gray-300"
                } mt-5">
                    ${totalCalories}
                </p>

                <p class="text-xs ${
                  totalCalories > 0 ? "text-emerald-600" : "text-gray-300"
                } mt-1">
                    kcal
                </p>

                ${
                  itemsCount > 0
                    ? `
                            <p class="text-xs text-gray-500 mt-1">
                                ${itemsCount} ${itemsCount === 1 ? "item" : "items"}
                            </p>
                          `
                    : ""
                }

            </div>
        `;
  }

  document.querySelector(".weekly-overview").innerHTML = weekHTML;
}
function displayWeeklyStats() {
  let totalCalories = 0;
  let totalItems = 0;
  let daysOnGoal = 0;

  const today = new Date();

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  let dailyCalories = {};

  for (let i = 0; i < foodLog.length; i++) {
    const mealDate = new Date(foodLog[i].loggedAt);

    if (mealDate >= startOfWeek && mealDate <= today) {
      totalCalories += Number(foodLog[i].calories) || 0;
      totalItems++;

      const dateKey = mealDate.toISOString().split("T")[0];

      if (!dailyCalories[dateKey]) {
        dailyCalories[dateKey] = 0;
      }

      dailyCalories[dateKey] += Number(foodLog[i].calories) || 0;
    }
  }

  for (const date in dailyCalories) {
    if (dailyCalories[date] >= 2000) {
      daysOnGoal++;
    }
  }

  const weeklyAverage =
    totalItems > 0 ? Math.floor(totalCalories / totalItems) : 0;

  document.querySelector("#weekly-average").textContent =
    `${weeklyAverage} kcal`;

  document.querySelector("#total-items").textContent =
    `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

  document.querySelector("#days-on-goal").textContent = `${daysOnGoal} / 7`;
}

document.addEventListener("DOMContentLoaded", function () {
  foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];

  displayWeeklyStats();
});






const inpSearch = document.querySelector("#product-search-input");
const searchProductBtn = document.querySelector("#search-product-btn");
let eat = [];
let totalProducts = 0;
async function getProduct(name) {
  let respons = await fetch(
    `https://nutriplan-api.vercel.app/api/products/search?q=${name}`,
  );
  let data = await respons.json();
  let get = await data.results;
  eat = get;
  console.log(data);
  
    totalProducts = data.pagination.total;
  if (eat.length === 0) {
    document.querySelector("#products-grid1").innerHTML = `
                            <div class="flex flex-col items-center justify-center py-16 text-center">

    <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <i class="fa-solid fa-box-open text-3xl text-gray-400"></i>
    </div>

    <p class="text-lg font-semibold text-gray-600 mb-1">
        No data to display
    </p>

    <p class="text-sm text-gray-400">
        Search for a product or browse by category
    </p>

</div>
        `;

    return;
  }
  disProduct();
   displayProductCount()
}

searchProductBtn.addEventListener("click", function () {
  started();
});
async function started() {
  document.querySelector("#products-grid1").innerHTML = `
        <span class="loader"></span>
    `;

  await getProduct(inpSearch.value);
}

function disProduct() {
  let cat = "";

 
  

  for (let i = 0; i < eat.length; i++) {
       
    cat += `
  <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group product-card"
                data-barcode="${eat[i].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                    src="${eat[i].image}"
                    alt="${eat[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                  Nutri-Score ${eat[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                   ${eat[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                     ${eat[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                     ${eat[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${Math.floor(eat[i].nutrients.calories)} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${eat[i].nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${eat[i].nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${eat[i].nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${eat[i].nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
 
 
 `;
  }
  document.querySelector("#products-grid1").innerHTML = cat;
}



const barcodeInput = document.querySelector("#barcode-input");
const barcodeSearchBtn = document.querySelector("#lookup-barcode-btn");
 
async function getProductByBarcode(barcode) {
    const response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );

    const data = await response.json();
 
    
    if (!data.result) {
        document.querySelector("#products-grid1").innerHTML = `
                          <div class="flex flex-col items-center justify-center py-16 text-center">

    <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <i class="fa-solid fa-box-open text-3xl text-gray-400"></i>
    </div>

    <p class="text-lg font-semibold text-gray-600 mb-1">
        No data to display
    </p>

    <p class="text-sm text-gray-400">
        Search for a product or browse by category
    </p>

</div>
        `;

        return;
    }
    eat = [data.result];

    disProduct();
    
}

barcodeSearchBtn.addEventListener("click", function () {
    getProductByBarcode(barcodeInput.value);
});

async function searchByBarcode() {

    document.querySelector("#products-grid1").innerHTML = `
        <span class="loader"></span>
    `;

    await getProductByBarcode(barcodeInput.value);
}
barcodeSearchBtn.addEventListener("click",function () {
      searchByBarcode();
})


function displayProductCount() {

    document.querySelector("#products-count").textContent =
        `Search for ${totalProducts} products to see results`;
}


const productsGrid = document.querySelector("#products-grid1");

productsGrid.addEventListener("click", function (e) {

    const productCard = e.target.closest(".product-card");

    if (!productCard) {
        return;
    }

    const barcode = productCard.dataset.barcode;

    const product = eat.find(function (item) {
        return String(item.barcode) === String(barcode);
    });
 
      if (product) {
        showProductModal(product);
    }
});

 function showProductModal(product) {

    document.body.insertAdjacentHTML(
        "beforeend",
        `
        <div
            id="product-modal"
            class="fixed inset-0 bg-black/50 flex items-center justify-center z-[99999] p-4"
        >
            <div class="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">

                <div class="flex items-center gap-4 mb-6">

                    <img
                        src="${product.image || "images/no-image.png"}"
                        alt="${product.name}"
                        class="w-16 h-16 rounded-xl object-cover"
                    >

                    <div>
                        <h2 class="text-xl font-bold text-gray-900">
                            ${product.name}
                        </h2>

                        <p class="text-sm text-gray-500">
                            ${product.brand || "Unknown Brand"}
                        </p>

                    </div>

                </div>


                <div class="bg-emerald-50 rounded-xl p-4 mb-6">

                    <p class="text-sm text-gray-500 mb-3">
                        Nutrition Information:
                    </p>

                    <div class="grid grid-cols-4 gap-2 text-center">

                        <div>
                            <p class="font-bold text-emerald-600">
                                ${Math.floor(product.nutrients?.calories ?? 0)}
                            </p>

                            <span class="text-xs text-gray-500">
                                Calories
                            </span>
                        </div>


                        <div>
                            <p class="font-bold text-blue-500">
                                ${Math.floor(product.nutrients?.protein ?? 0)}g
                            </p>

                            <span class="text-xs text-gray-500">
                                Protein
                            </span>
                        </div>


                        <div>
                            <p class="font-bold text-orange-500">
                                ${Math.floor(product.nutrients?.carbs ?? 0)}g
                            </p>

                            <span class="text-xs text-gray-500">
                                Carbs
                            </span>
                        </div>


                        <div>
                            <p class="font-bold text-purple-500">
                                ${Math.floor(product.nutrients?.fat ?? 0)}g
                            </p>

                            <span class="text-xs text-gray-500">
                                Fat
                            </span>
                        </div>

                    </div>


                    <div class="text-center mt-4">

                        <p class="font-bold text-yellow-500">
                            ${Math.floor(product.nutrients?.sugar ?? 0)}g
                        </p>

                        <span class="text-xs text-gray-500">
                            Sugar
                        </span>

                    </div>

                </div>


                <div class="flex gap-3">

                    <button
                        id="log-product-meal"
                        class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold"
                    >
                        Log This Meal
                    </button>

                    <button
                        id="close-product-modal"
                        class="flex-1 py-3 bg-gray-100 rounded-xl font-semibold"
                    >
                        Close
                    </button>

                </div>

            </div>
        </div>
        `
    );


     
    document
        .querySelector("#close-product-modal")
        .addEventListener("click", function () {

            document
                .querySelector("#product-modal")
                ?.remove();

        });


      document
    .querySelector("#log-product-meal")
    .addEventListener("click", function () {
 showSuccessToast();
        const loggedProduct = {
            id: product.barcode,
            name: product.name,
            thumbnail: product.image,
            brand: product.brand,

            servings: 1,

            calories: Number(product.nutrients?.calories) || 0,
            protein: Number(product.nutrients?.protein) || 0,
            carbs: Number(product.nutrients?.carbs) || 0,
            fat: Number(product.nutrients?.fat) || 0,
            sugar: Number(product.nutrients?.sugar) || 0,

            time: new Date().toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit"
            }),

            loggedAt: new Date().toISOString()
        };

        foodLog.push(loggedProduct);

        localStorage.setItem(
            "foodLog",
            JSON.stringify(foodLog)
        );
        

        document.querySelector("#product-modal")?.remove();

        displayFoodLog();
        displayTodayNutrition();
        displayWeeklyOverview();
        displayWeeklyStats();
        });
}

 function showSuccessToast() {

    const toast = document.createElement("div");

    toast.innerHTML = `
        <div
            id="success-toast"
            class="fixed top-5 right-5 z-[9999] w-full max-w-sm"
        >
            <div
                class="bg-white rounded-2xl shadow-2xl p-5 border-l-4 border-green-500"
            >

                <div class="flex items-center gap-4">

                    <div
                        class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center"
                    >
                        <i
                            class="fa-solid fa-check text-2xl text-green-500"
                        ></i>
                    </div>

                    <div>
                        <h2 class="text-lg font-bold text-gray-700">
                            Add to Success
                        </h2>

                        <p class="text-sm text-gray-500 mt-1">
                            Meal has been added successfully.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}


const sidebar = document.querySelector("#sidebar");
const menuBtn = document.querySelector("#header-menu-btn");
const closeBtn = document.querySelector("#sidebar-close-btn");

menuBtn.addEventListener("click", function () {
    sidebar.classList.add("open");
});

closeBtn.addEventListener("click", function () {
    sidebar.classList.remove("open");
});
 

 

 
 
 