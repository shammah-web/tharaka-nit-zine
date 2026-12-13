// ===== STEP 1: THE DATA =====
// Each profile has a name, a picture and a description.
// Change these starting values to whatever you like.
// "picture" can be a file path like "images/sam.jpg" or left as the default.

// A simple grey person icon used until a real picture is chosen
var defaultPicture =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
    '<rect width="200" height="200" fill="#3a3a3a"/>' +
    '<circle cx="100" cy="78" r="36" fill="#8a8578"/>' +
    '<path d="M30 190c0-40 31-66 70-66s70 26 70 66z" fill="#8a8578"/>' +
    '</svg>'
  );

var profiles = [
  { name: "Member 1", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 2", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 3", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 4", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 5", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 6", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 7", picture: defaultPicture, description: "Write something about this member." },
  { name: "Member 8", picture: defaultPicture, description: "Write something about this member." }
];

// Remember which card is being edited (-1 means none)
var editingIndex = -1;

// The new picture chosen while editing (empty until the user picks one)
var newPicture = "";

var grid = document.getElementById("card-grid");


// ===== STEP 2: LOAD SAVED CHANGES =====
// Saved edits stay in the browser, so they are still there after a refresh.
function loadSaved() {
  try {
    var saved = localStorage.getItem("collectiveProfiles");
    if (saved) {
      profiles = JSON.parse(saved);
    }
  } catch (error) {
    console.log("Could not load saved profiles.", error);
  }
}

function saveToBrowser() {
  try {
    localStorage.setItem("collectiveProfiles", JSON.stringify(profiles));
  } catch (error) {
    // Happens if the pictures are too big for the browser to store
    alert("Saved on screen, but the pictures are too big to keep after refresh. Try smaller pictures.");
  }
}


// ===== STEP 3: DRAW THE CARDS =====
function showCards() {
  grid.innerHTML = ""; // clear the grid first

  for (var i = 0; i < profiles.length; i++) {
    var p = profiles[i];
    var card = document.createElement("article");
    card.className = "card";

    if (i === editingIndex) {
      // EDIT MODE: show input boxes
      card.innerHTML =
        '<span class="badge">' + (i + 1) + '</span>' +
        '<img class="photo" id="preview" src="' + p.picture + '" alt="Preview of picture">' +
        '<label>Picture <input type="file" id="picture-input" accept="image/*"></label>' +
        '<label>Name <input type="text" id="name-input"></label>' +
        '<label>Description <textarea id="description-input"></textarea></label>' +
        '<button class="btn save" data-action="save" data-index="' + i + '">Save</button>' +
        '<button class="btn" data-action="cancel">Cancel</button>';
    } else {
      // NORMAL MODE: just show the profile
      card.innerHTML =
        '<span class="badge">' + (i + 1) + '</span>' +
        '<img class="photo" src="' + p.picture + '" alt="Photo of ' + escapeText(p.name) + '">' +
        '<h2>' + escapeText(p.name) + '</h2>' +
        '<p>' + escapeText(p.description) + '</p>' +
        '<button class="btn" data-action="edit" data-index="' + i + '">Edit</button>';
    }

    grid.appendChild(card);
  }

  // Fill the input boxes with the current text (safer than putting it in the HTML above)
  if (editingIndex !== -1) {
    document.getElementById("name-input").value = profiles[editingIndex].name;
    document.getElementById("description-input").value = profiles[editingIndex].description;
    document.getElementById("picture-input").addEventListener("change", pickPicture);
  }
}

// Stops typed text from being read as HTML code
function escapeText(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}


// ===== STEP 4: PICTURE CHOOSER =====
// Reads the chosen file and shows it as a preview.
function pickPicture(event) {
  var file = event.target.files[0];
  if (!file) return;

  var reader = new FileReader();
  reader.onload = function () {
    newPicture = reader.result;
    document.getElementById("preview").src = newPicture;
  };
  reader.readAsDataURL(file);
}


// ===== STEP 5: BUTTON CLICKS =====
// One listener on the grid handles every Edit / Save / Cancel button.
grid.addEventListener("click", function (event) {
  var button = event.target.closest("button");
  if (!button) return;

  var action = button.getAttribute("data-action");
  var index = Number(button.getAttribute("data-index"));

  if (action === "edit") {
    editingIndex = index;
    newPicture = "";
    showCards();
  }

  if (action === "save") {
    var name = document.getElementById("name-input").value.trim();
    var description = document.getElementById("description-input").value.trim();

    // Keep the old text if a box was left empty
    if (name !== "") profiles[index].name = name;
    if (description !== "") profiles[index].description = description;
    if (newPicture !== "") profiles[index].picture = newPicture;

    saveToBrowser();
    editingIndex = -1;
    showCards();
  }

  if (action === "cancel") {
    editingIndex = -1;
    showCards();
  }
});


// ===== STEP 6: START =====
loadSaved();
showCards();


// ===== GUESTBOOK (below the cards) =====
// A few starting notes. New entries are added at the top.
var guestNotes = [
  { name: "Visitor", message: "Great work, team! Love the campus stories." },
  { name: "Visitor", message: "Proud of this crew. Keep going!" }
];

var guestList = document.getElementById("guest-list");

function loadGuestbook() {
  try {
    var saved = localStorage.getItem("collectiveGuestbook");
    if (saved) {
      guestNotes = JSON.parse(saved);
    }
  } catch (error) {
    console.log("Could not load guestbook.", error);
  }
}

function showGuestbook() {
  guestList.innerHTML = "";
  for (var i = 0; i < guestNotes.length; i++) {
    var note = document.createElement("div");
    note.className = "guest-note";
    note.innerHTML =
      "<strong>" + escapeText(guestNotes[i].name) + "</strong>" +
      escapeText(guestNotes[i].message);
    guestList.appendChild(note);
  }
}

document.getElementById("guest-submit").addEventListener("click", function () {
  var nameBox = document.getElementById("guest-name");
  var messageBox = document.getElementById("guest-message");
  var name = nameBox.value.trim();
  var message = messageBox.value.trim();

  if (message === "") {
    alert("Please write a message first.");
    return;
  }
  if (name === "") name = "Visitor";

  guestNotes.unshift({ name: name, message: message });

  try {
    localStorage.setItem("collectiveGuestbook", JSON.stringify(guestNotes));
  } catch (error) {
    console.log("Could not save guestbook.", error);
  }

  nameBox.value = "";
  messageBox.value = "";
  showGuestbook();
});

loadGuestbook();
showGuestbook();