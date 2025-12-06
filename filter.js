function filter(arr, func) {
    let resolt = []
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i], i, arr)) resolt.push(arr[i])
    }
    return resolt
}
function reject(arr, func) {
    let resolt = []
    for (let i = 0; i < arr.length; i++) {
        if (!func(arr[i], i, arr)) resolt.push(arr[i])
    }
    return resolt
}
function partition(arr, func) {
    let resolt=[],resoltTrue=[],resoltFalse=[]
     for (let i = 0; i < arr.length; i++) {
        if (func(arr[i], i, arr)) resoltTrue.push(arr[i])
            else resoltFalse.push(arr[i])
     }
     resolt.push(resoltTrue)
     resolt.push(resoltFalse)


     return resolt

}
