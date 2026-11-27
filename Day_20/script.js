function show(txt = "Hello") {
    console.log("---------------------");
    console.log(txt);
    console.log("---------------------");
}

show("Hi");
setTimeout(show, 0);
show("Bye");
