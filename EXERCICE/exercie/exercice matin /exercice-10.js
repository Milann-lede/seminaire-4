function sum(a, b) {
    return a + b;
}
function sub(a, b) {
    return a - b;
}

function isEven(N) {
    if (N % 2 == 0){
        return "true"
    }else {
        return "false"
    }
}
let result = isEven(8);
console.log(result)