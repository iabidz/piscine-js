function map(arr, func) {
    let repons = []
    for (let i = 0; i < arr.length; i++) {

        // ment, index , array )
        repons.push(func(arr[i], i, arr))
    }
    return repons
}
function flatMap(arr, func) {
    let resolt = []
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i])) resolt.push(arr[i])
    }
    return resolt
}