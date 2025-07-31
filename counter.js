let count = 0;
function increment() {
    count += 1;
    let counter = document.getElementById("count");
    counter.textContent = count;
}

function decrement() {
    count -= 1;
    let counter = document.getElementById("count");
    counter.textContent = count;
}

function reset() {
    count = 0;
    let counter = document.getElementById("count");
    counter.textContent = count;
}