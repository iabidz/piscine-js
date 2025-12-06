function filter(arr, func) {
    let resolt = []
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i], i, arr)) resolt.push(arr[i])
    }
    return resolt
}
function reject() {
    let resolt = []
    for (let i = 0; i < arr.length; i++) {
        if (!func(arr[i], i, arr)) resolt.push(arr[i])
    }
    return resolt
}
function partition() {

}