const form =document.getElementById("noteForm");
const input =document.getElementById("noteInput");
const list =document.getElementById("notesList");

function displayNotes() {
    list.innerHTML = "";
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(function(note) {
        const li = document.createElement("li");
        li.textContent = note;
        list.appendChild(li);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const note = input.value;
    if (note === "") {
        alert("Please enter a valid note!");
        return;
    }
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));
    input.value = "";
    displayNotes();
});
displayNotes();