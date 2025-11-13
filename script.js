let increase = document.querySelector("#increase");
let decrease = document.querySelector("#decrease");
let counter = document.querySelector("h1");

let count = 0;
increase.addEventListener("click", function () {
    count++;
    counter.textContent = count;
});

decrease.addEventListener("click", function () {
    if (count > 0) {
        count--;
        counter.textContent = count;
    }
});
