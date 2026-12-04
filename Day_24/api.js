const URL = "https://dummyjson.com/products";

async function getData() {
    try {
        const res = await fetch(URL);
        const data = await res.json();

        renderUI(data);
    } catch (err) {
        alert("Something went wrong");
        console.log(err);
    }
}

getData();

function renderUI(data) {
    console.log(data);
    // const products = data.products;
    const { products } = data;
    console.log(products);

    const n = products.length;
    let i = 0;

    while (i < n) {
        console.log(products[i].title);

        const newDiv = document.createElement("div");
        newDiv.className = "card-container";
        newDiv.innerHTML = `
        <img src="${products[i].thumbnail}" height="100">
        <h3>Hello</h3>
        <p>Ok</p>
        `;

        const parent = document.getElementById("root");
        parent.appendChild(newDiv);

        i++;
    }
}
