// A simple grey person icon used until a real picture is added.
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
  { name: "Shammah Yaola", picture: "images/shammah-yaola.jpeg", description: "" },
  { name: "Leaky Mbugua", picture: "images/leaky-mbugua.jpeg", description: "" },
  { name: "Samuel Wainaina", picture: "images/samuel-wainaina.jpeg", description: "" }
];

var grid = document.getElementById("card-grid");

// Render the fixed profile list.
function showCards() {
  grid.innerHTML = "";

  for (var i = 0; i < profiles.length; i++) {
    var p = profiles[i];
    var card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<span class="badge">' + (i + 1) + '</span>' +
      '<img class="photo" src="' + p.picture + '" alt="Photo of ' + escapeText(p.name) + '">' +
      '<h2>' + escapeText(p.name) + '</h2>' +
      '<p>' + escapeText(p.description) + '</p>';
    grid.appendChild(card);
  }
}

function escapeText(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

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