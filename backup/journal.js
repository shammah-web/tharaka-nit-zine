// ---------- 1. Tickets: click to toggle "GOING" ----------
var tickets = document.querySelectorAll(".ticket");

tickets.forEach(function (ticket) {
  ticket.addEventListener("click", function () {
    ticket.classList.toggle("going");
  });
});


// ---------- 2. Polaroids: click to straighten ----------
var polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach(function (polaroid) {
  polaroid.addEventListener("click", function () {
    polaroid.classList.toggle("active");
  });
});


// ---------- 3. Essay modal ----------
var essays = {
  little: {
    title: "The Little Things",
    text: "The worn bench by the library, the chalk dust in the lecture hall, the smell of chapati at the canteen. We rush past them every day, but they are what we will remember when we leave Chuka."
  },
  ndagani: {
    title: "Ndagani After Hours",
    text: "When the lecture halls empty out, the best conversations start. Between the cold tea and the unfinished assignments, we found out who we really were. We wrote some of it down."
  }
};

var modal = document.getElementById("modal");
var modalTitle = document.getElementById("modal-title");
var modalText = document.getElementById("modal-text");
var readButtons = document.querySelectorAll(".read-btn");

readButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var essay = essays[button.dataset.essay];
    modalTitle.textContent = essay.title;
    modalText.textContent = essay.text;
    modal.classList.toggle("open");
  });
});

document.getElementById("modal-close").addEventListener("click", function () {
  modal.classList.toggle("open");
});

// Click the dark background to close too
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.toggle("open");
  }
});


// ---------- 4. Poll with localStorage ----------
var pollOptions = document.querySelectorAll(".poll-option");
var pollTotal = document.getElementById("poll-total");

// Load saved votes, or start with some sample numbers
var votes = JSON.parse(localStorage.getItem("pollVotes"));
if (votes === null) {
  votes = { chai: 24, noodles: 31, energy: 12, coffee: 18 };
}

var myChoice = localStorage.getItem("pollChoice");

function showPoll() {
  var total = votes.chai + votes.noodles + votes.energy + votes.coffee;

  pollOptions.forEach(function (option) {
    var name = option.dataset.option;
    var percent = Math.round((votes[name] / total) * 100);

    option.querySelector(".poll-fill").style.width = percent + "%";
    option.querySelector(".poll-percent").textContent = percent + "%";

    if (name === myChoice) {
      option.classList.add("chosen");
    }
  });

  pollTotal.textContent = total + " votes so far";
}

pollOptions.forEach(function (option) {
  option.addEventListener("click", function () {
    if (myChoice !== null) {
      pollTotal.textContent = "You already voted!";
      return;
    }

    var name = option.dataset.option;
    votes[name] = votes[name] + 1;
    myChoice = name;

    localStorage.setItem("pollVotes", JSON.stringify(votes));
    localStorage.setItem("pollChoice", name);

    showPoll();
  });
});

showPoll();


// ---------- 5. Secret Admirer wall ----------
var blockedWords = ["stupid", "idiot", "hate", "ugly", "loser"];

var noteText = document.getElementById("note-text");
var notePs = document.getElementById("note-ps");
var noteError = document.getElementById("note-error");
var notesList = document.getElementById("notes-list");

document.getElementById("post-btn").addEventListener("click", function () {
  var text = noteText.value.trim();
  var ps = notePs.value.trim();

  if (text === "") {
    noteError.textContent = "Write something first!";
    return;
  }

  // .some() is true if ANY blocked word appears in the note
  var lower = (text + " " + ps).toLowerCase();
  var isBlocked = blockedWords.some(function (word) {
    return lower.includes(word);
  });

  if (isBlocked) {
    noteError.textContent = "Your note has a word that isn't allowed. Keep it kind!";
    return;
  }

  noteError.textContent = "";

  // Build the new note
  var note = document.createElement("div");
  note.className = "secret";

  var mainText = document.createElement("p");
  mainText.textContent = text;
  note.appendChild(mainText);

  if (ps !== "") {
    var psText = document.createElement("p");
    psText.className = "ps";
    psText.textContent = "P.S. " + ps;
    note.appendChild(psText);

    var button = document.createElement("button");
    button.className = "unseal-btn";
    button.textContent = "Unseal P.S.";
    note.appendChild(button);
  }

  notesList.prepend(note);

  noteText.value = "";
  notePs.value = "";
});

// Unseal P.S.: one listener on the list works for old AND new notes
notesList.addEventListener("click", function (event) {
  if (event.target.classList.contains("unseal-btn")) {
    var note = event.target.parentElement;
    note.classList.toggle("open");

    if (note.classList.contains("open")) {
      event.target.textContent = "Seal P.S.";
    } else {
      event.target.textContent = "Unseal P.S.";
    }
  }
});