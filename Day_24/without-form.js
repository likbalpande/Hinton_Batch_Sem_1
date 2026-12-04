let username = "";
let email = "";
let password = "";

function handleName(e) {
    username = e.target.value;
}

function handleEmail(e) {
    email = e.target.value;
}

function handlePassword(e) {
    password = e.target.value;
}

function handleShow() {
    console.log(username, email, password);
}
