function show(e) {
    // autocomplete
    // h --> hinton
    // b --> bengio
    // l --> lecun
    // o --> other
    const alpha = e.key;

    if (alpha == "h") {
        e.target.value += "inton";
    } else if (alpha == "l") {
        e.target.value += "ecun";
    } else if (alpha == "b") {
        e.target.value += "engio";
    } else {
        e.target.value += "ther";
    }
}
