function fold(arr, func, acc) {
    for (let i = 0; i < arr.length; i++) {
        acc = func(acc, arr[i])
    }
    return acc
}

function foldRight(arr, func, acc) {
    for (let i = arr.length - 1; i >= 0; i--) {
        acc = func(acc, arr[i])
    }
    return acc
}
function reduce(arr, func, acc = arr[0]) {
    for (let i = 1; i < arr.length; i++) {
        acc = func(acc, arr[i])
    }
    return acc
}
function reduceRight(arr, func, acc = arr[arr.length -1]) {
    //console.log(String(acc));

    for (let i = arr.length - 2; i >= 0; i--) {
       // console.log(arr[i],i)
        acc = func(acc, arr[i])
    }
    
    return acc

}
// const concatenate = (a = '', b) => ab
// // const adder = (a, b) => a + b
//  console.log(reduce( ['93 ', 'is ', 'a ', 'simple ', 'example'],concatenate,39));
