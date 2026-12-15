
const searchBox = document.getElementById("searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");
const clubCards = document.querySelectorAll(".club-card");
const noResults = document.getElementById("noResults");


let selectedCategory = "all";


function updateClubs() {
  const searchText = searchBox.value.toLowerCase();
  let visibleCount = 0;

  clubCards.forEach(function (card) {

    const category = card.dataset.category;
    const cardText = card.textContent.toLowerCase();


    const matchesCategory = selectedCategory === "all" || category === selectedCategory;
    const matchesSearch = cardText.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "flex";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });


  noResults.style.display = visibleCount === 0 ? "block" : "none";
}


searchBox.addEventListener("input", updateClubs);


filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");


    selectedCategory = button.dataset.category;
    updateClubs();
  });
});