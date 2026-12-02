function handleInput(e) {
    // console.log(e);
    console.log(e.target.value);

    const res = e.target.value;

    const usernameElement = document.getElementById("user-name");

    usernameElement.innerText = res;
}
