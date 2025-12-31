const input = document.querySelector("input");
const btn = document.querySelector("button");
const screendata = document.getElementById("screen-data");

let recipesData = [];

fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
  .then((response) => response.json())
  .then((res) => {
    recipesData = res.meals;
    console.log("API Data:", recipesData);
    foo(screendata, recipesData);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

function foo(container, data) {
  container.innerHTML = "";

  data.forEach((item) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${item.strMealThumb}" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 class="card-title">${item.strMeal}</h5>
        <p class="card-text">Recipe from ${item.strArea}</p>
      </div>
    `;

    container.appendChild(div);
  });
}

btn.addEventListener("click", () => {
  const searchValue = input.value.trim();

  if (searchValue === "") {
    alert("Please enter a search term.");
    return;
  }

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`)
    .then((res) => res.json())
    .then((data) => {
      if (!data.meals) {
        alert("No matching recipes found.");
        return;
      }
      foo(screendata, data.meals);
    });
});
