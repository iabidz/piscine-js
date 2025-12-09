function invert(obj) {
    let resolt = {}
    let key = Object.keys(obj)
    let value = Object.values(obj)
    for (let i = 0; i < key.length; i++) {
        resolt[value[i]] = key[i]
    }
    return resolt

}