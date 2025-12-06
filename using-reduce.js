function adder(arr,num=0){
    return arr.reduce((a,b)=>a+b,num)
}
function sumOrMul(arr, num = 0) {
    return arr.reduce((a, b) => {
        if (b % 2 === 0) return a * b;
        else return a + b;
    }, num);
}

function funcExec(arr,num=0){
    let cont=0
    return arr.reduce((a, ) => {
        cont++
        if (cont % 2 === 0) return a * b;
        else return a + b;
    }, num);
}



// console.log(sumOrMul([18, 17, 7, 13, 25], 12))
// //console.log(adder([1,2,3]));
