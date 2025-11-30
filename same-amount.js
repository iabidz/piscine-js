function sameAmount(str, reg1, reg2) {
    reg1 = new RegExp(reg1, "g")
    reg2 = new RegExp(reg2, "g")
    if (reg1.test(str) && reg2.test(str)) {
        if (str.match(reg1).length === str.match(reg2).length) {
            return true
        }
    }
    return false
}
