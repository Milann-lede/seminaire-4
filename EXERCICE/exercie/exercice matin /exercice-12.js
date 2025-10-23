function sum(a, b){
    return a + b;
}

function carre(a){
    return a * a
}
function carresume(a, b){
    return carre(sum(a, b))
}

let result = carresume(2, 7)
console.log(result)