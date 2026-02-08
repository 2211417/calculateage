let input = document.querySelector('input');
let button = document.querySelector('button');
let result = document.querySelector('p');

function calculateage(){
    let calage = input.value.split("-");
    let res = 2026 - Number(calage[0]);
    result.innerHTML = `your age is ${res} year old`;
}


button.addEventListener("click", calculateage);
