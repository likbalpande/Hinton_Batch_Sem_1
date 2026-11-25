// function sayHello() {
//     console.log("Hello!");
// }
// const greet = sayHello;
// console.log(greet);
// greet();
// console.log(sayHello);
// sayHello();

// ------------------

// const abcd = function (txt) {
//     console.log("Bye!", txt);
// };

// const a = "hello world";

// abcd("Likhilesh");

function add(a, b) {
    console.log("Inside add function");
    return a + b;
}

function multiply(a, b) {
    console.log("Inside multiply function");
    return a * b;
}

function calculate(a, operation) {
    const ans = add(a, operation);
    return ans;
}

console.log(calculate(10, 20));
