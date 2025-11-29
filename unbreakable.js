function split(str, sep) {
    let s = ""
    let result = []

    if (sep == '') {
        for (let i = 0; i < str.length; i++) {
            result.push(str[i])
        }
        return result
    }

    for (let i = 0; i < str.length; i++) {
        if (str.slice(i, i + sep.length) == sep){
            result.push(s)
            s = ""
            if (i < str.length) i += sep.length - 1
            continue
        }
        s += str[i]
    }
    result.push(s)
    return result
}
function join(arr, jo) {
    let s = ""
    let resolt = ""
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            s += arr[i][j]
        }
        resolt += s 
        if (i+1<arr.length)resolt +=jo
        s = ""

    }
    // resolt += s 
    return resolt
}
console.log(join(['ggg', 'ddd', 'b'], ' - '))