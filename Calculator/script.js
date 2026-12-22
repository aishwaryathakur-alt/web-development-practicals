function getNumbers() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    return [a, b];
}

function add() {
    let [a, b] = getNumbers();
    document.getElementById("ans").innerText = "Result: " + (a + b);
}

function sub() {
    let [a, b] = getNumbers();
    document.getElementById("ans").innerText = "Result: " + (a - b);
}

function mul() {
    let [a, b] = getNumbers();
    document.getElementById("ans").innerText = "Result: " + (a * b);
}

function div() {
    let [a, b] = getNumbers();
    document.getElementById("ans").innerText = "Result: " + (a / b);
}