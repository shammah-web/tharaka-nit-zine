// Step 1: Get the elements we need from the page
const searchBox = document.getElementById("searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");
const clubCards = document.querySelectorAll(".club-card");
const noResults = document.getElementById("noResults");

// Step 2: Remember which category is selected (starts as "all")
let selectedCategory = "all";

// Step 3: A function that shows or hides each card
function updateClubs() {
  const searchText = searchBox.value.toLowerCase();
  let visibleCount = 0;

  clubCards.forEach(function (card) {
    // The card's category and all of its text
    const category = card.dataset.category;
    const cardText = card.textContent.toLowerCase();

    // Does it match the filter button? Does it match the search?
    const matchesCategory = selectedCategory === "all" || category === selectedCategory;
    const matchesSearch = cardText.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "flex";   // show
      visibleCount++;
    } else {
      card.style.display = "none";   // hide
    }
  });

  // Show the "No clubs found" message if nothing is visible
  noResults.style.display = visibleCount === 0 ? "block" : "none";
}

// Step 4: Run the function every time the user types
searchBox.addEventListener("input", updateClubs);

// Step 5: Run the function when a filter button is clicked
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove "active" from all buttons, then add it to the clicked one
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    // Save the chosen category and update the cards
    selectedCategory = button.dataset.category;
    updateClubs();
  });
});