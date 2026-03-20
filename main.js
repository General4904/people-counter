let count = 0;
let incrementBtn = document.querySelector(".increment-btn");
let resetBtn = document.querySelector(".reset-btn");
let saveBtn = document.querySelector("#save-btn");
let countEl = document.getElementById("count-el");
countEl.innerHTML = 0;

function incrementCount() {
  count = count + 1;
  countEl.innerHTML = count;
  return count;
}

incrementBtn.addEventListener("click", incrementCount);

function save() {
  console.log(count);
}

saveBtn.addEventListener("click", save);

resetBtn.addEventListener("click", () => {
  count = 0;
  countEl.innerHTML = 0;
});
