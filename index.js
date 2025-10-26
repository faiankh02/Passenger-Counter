// 1. Grab the save-el paragrah and store it in a variable called saveEl
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    // Change this to use the plus equal technique you've learned
    count  += 1
    countEl.innerText = count
}

function save() { 
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}
function reset() {
    count = 0
    countEl.innerText = count
}
reset()
    // 1. Create a variable that contains both the count and the dash separator, i.e. "12 - "
// 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    // 3. Render the variable in the saveEl using innerText
    // NB: Make sure to not delete the existing content of the paragraph

    // let countStr = count + "-"
    // saveEl.innerText += countStr