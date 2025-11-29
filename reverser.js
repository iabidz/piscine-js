function reverse(str) {
    let resolt
    if (typeof str === "string") resolt = ""
    else resolt = []
    for (let i = str.length-1; i >= 0; i--) {
    
        if (typeof str === "string") resolt += str[i]
        else resolt.push(str[i])
    }
    return resolt
}
