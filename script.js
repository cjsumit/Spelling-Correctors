const charVal = document.getElementById("textarea");
let TotalCount = document.getElementById("Total_count");
let RemainingCount = document.getElementById("Remaining_count");

let count = 0;

function updateCounter() {
    count = charVal.value.length;
    TotalCount.innerText = count;
    RemainingCount.innerText = 150 - count;
};
charVal.addEventListener("keyup", () => updateCounter());

const CopyText = () => {
    charVal.select();
    charVal.setSelectionRange(0, 9999); //For Mobiles......
    navigator.clipboard.writeText(charVal.value);
};