// function add(x, y) {
//     const ans = x + y;
//     return ans;
// }

// function mul(x, y) {
//     const ans = x * y;
//     return ans;
// }

// function calculate(a, b, cb) {
//     if (a > 0 && b > 0) {
//         const res = cb(a, b);
//         console.log(res);
//     } else {
//         console.log("Error...");
//     }
// }

// const m = 10;
// const n = 20;

// calculate(m, n, mul);

// console.log("END");

// ------------------------------------------------------------

// console.log("START");

// function show() {
//     console.log("Hello");
// }

// setTimeout(show, 0);

// console.log("END");

// ------------------------------------------------------

function helper() {
    const timeElement = document.getElementById("time");

    // get old value
    const oldValue = timeElement.innerText;

    // convert it to number
    // add 1 to it
    const newValue = Number(oldValue) + 1;

    // store new value
    timeElement.innerText = newValue;
}

function startStopwatch() {
    setInterval(helper, 1000);
}
