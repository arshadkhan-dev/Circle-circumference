
let btnEl = document.querySelector("button");
let inputEl = document.querySelector("input");
let resultEl = document.querySelector("p");

btnEl.onclick = function(){

    let radius = parseFloat(inputEl.value);
    const pi = 3.1415;
    let circumference = 2 * pi * radius;
    circumference = parseFloat(circumference.toFixed(2));
    resultEl.textContent = `Circumference is ${circumference} `;
}