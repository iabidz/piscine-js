function slice(str, startingIndex = 0, endingIndex = str.length) {
    let s
    if (typeof (str) === 'string') {
        s = ""
    } else {
        s = []
    }
    if (startingIndex < 0) startingIndex = str.length + startingIndex
    if (endingIndex < 0) endingIndex = str.length + endingIndex

    //console.log(startingIndex,endingIndex)
    for (let i = startingIndex; i < endingIndex; i++) {
        if (typeof (str) === 'string') {
        s += str[i]
            
        } else {
            s.push(str[i])
        }
    }
    return s

}
//console.log(slice('abcdef', 0, -2))
