// Define items
const items = [
  { id: "rice", label: "Rice", img: "assets/rice.svg" },
  { id: "sambar", label: "Sambar", img: "assets/sambar.svg" },
  { id: "avial", label: "Avial", img: "assets/avial.svg" },
  { id: "thoran", label: "Thoran", img: "assets/thoran.svg" },
  { id: "pappadam", label: "Pappadam", img: "assets/pappadam.svg" },
  { id: "payasam", label: "Payasam", img: "assets/payasam.svg" },
  { id:'banana',   name:'Banana',   img:'assets/banana.svg'},
  { id:'achar',    name:'Achar',    img:'assets/achar.svg' },
];

// Define slot layout
const slotLayout = [
  { id: "rice", top: "50%", left: "50%" },
  { id: "sambar", top: "60%", left: "60%" },
  { id: "avial", top: "30%", left: "60%" },
  { id: "thoran", top: "30%", left: "40%" },
  { id: "pappadam", top: "60%", left: "30%" },
  { id: "payasam", top: "40%", left: "85%" },
  { id: "banana", top: "50%", left: "10%" },
  { id: "achar", top: "40%", left: "25%" }
];

const leaf = document.getElementById("banana-leaf");
const itemsContainer = document.getElementById("items-container");
const resetBtn = document.getElementById("resetBtn");

const placed = new Set();

// Create slots with hints
slotLayout.forEach(slot => {
  const div = document.createElement("div");
  div.className = "slot";
  div.dataset.accept = slot.id;
  div.style.top = slot.top;
  div.style.left = slot.left;
  div.innerText = slot.id.charAt(0).toUpperCase() + slot.id.slice(1); // show hint
  leaf.appendChild(div);
});


// Create draggable items
function loadItems() {
  itemsContainer.innerHTML = "";
  items.forEach(item => {
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.label;
    img.id = item.id;
    img.className = "draggable";
    img.draggable = true;
    itemsContainer.appendChild(img);

    img.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", item.id);
    });
  });
}
loadItems();

function checkWin() {
  if (placed.size === items.length) {
    alert(" 👏👏 Congratulations! ✅ You completed the Sadya!");
  }
}

// Slot drag/drop logic
function bindSlotEvents() {
document.querySelectorAll(".slot").forEach(slot => {
  // Allow dropping
  slot.addEventListener("dragover", e => e.preventDefault());

  slot.addEventListener("drop", e => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    if (slot.dataset.accept === draggedId) {
      const draggedEl = document.getElementById(draggedId);
      // Append dragged element inside slot
      slot.innerHTML = ""; // remove hint
      slot.appendChild(draggedEl);
      slot.classList.add("correct");
      placed.add(draggedId);
      checkWin();
    } else {
      alert("❌ Wrong spot! Try again.");
    }
  });
});
}
bindSlotEvents();

// Reset button
resetBtn.addEventListener("click", () => {
  // Restore hints
  document.querySelectorAll(".slot").forEach(slot => {
    slot.innerHTML = slot.dataset.accept.charAt(0).toUpperCase() + slot.dataset.accept.slice(1);
    slot.classList.remove("correct");
  });
  // Reload draggable items
  loadItems();
  bindSlotEvents();
});

