// Task 1: Verification Log
console.log("Status Manager Started");
// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
mainTitle.innerHTML = "DOM Project: Ready!";

/* ======================================= */
// --- Task 4: Attribute Modification ---
toggleButton.setAttribute("data-action", "status-toggle");
toggleButton.addEventListener("click", toggleStatus);

/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
function highlightListItems()
{
    array = document.querySelectorAll("li");
    array.forEach(element => {element.style.color = "blue";});
}
highlightListItems();

/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
function toggleStatus(e)
{
    e.preventDefault();
    statusOutput.classList.toggle("hidden");
    mainTitle.style.backgroundColor = statusOutput.classList.contains("hidden") ? "" : "yellow";
    createTimestamp();

}
function createTimestamp()
{
    var newSpan = document.createElement("span")
    newSpan.textContent = new Date().toLocaleTimeString();
    statusOutput.appendChild(newSpan);

}
/* ======================================= */
// --- Task 10: Timed Animation ---
// start seizure
function startFlashing()
{
    intervalId = setInterval(() => {controlPanel.classList.toggle("hidden");}, 500);
    console.log("works?");
}
// end seizure
function stopFlashing()
{
    clearInterval(intervalId);
}

timerButton.addEventListener("dbclick",startFlashing);
timerButton.addEventListener("click",stopFlashing);
