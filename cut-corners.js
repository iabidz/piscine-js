function round(n) {
    let x = Math.abs(n)
    let resolt = 0
    let sign = 1
    if (n < 0) sign = -1
    while (x > 1) {
        if (x < 100) {
            x-- -
                resolt++
        } else if (x < 100000) {
            x -= 100
            resolt += 100
        } else {
            x -= 100000
            resolt += 100000
        }
    }
    let y = Math.abs(n) - resolt
    if (y > 0.5) {
        if (sign === 1) return (resolt * sign) + 1
        else return (resolt * sign) - 1

    }
    return resolt * sign

}
function ceil(n) {
    let x = Math.abs(n)
    let resolt = 0
    let sign = 1
    if (n < 0) sign = -1
    while (x > 1) {
        if (x < 100) {
            x-- -
                resolt++
        } else if (x < 100000) {
            x -= 100
            resolt += 100
        } else {
            x -= 100000
            resolt += 100000
        }
    }
    let y = Math.abs(n) - resolt
    if (y > 0) {
        if (sign === 1) return (resolt * sign) + 1
        else return (resolt * sign) 

    }
    return resolt * sign


}
function floor(n) {
    let x = Math.abs(n)
    let resolt = 0
    let sign = 1
    if (n < 0) sign = -1
    while (x > 1) {
        if (x < 100) {
            x-- -
                resolt++
        } else if (x < 100000) {
            x -= 100
            resolt += 100
        } else {
            x -= 100000
            resolt += 100000
        }
    }
    if (sign === 1) return (resolt * sign)
    else return (resolt * sign)-1

}
function trunc(n) {
    let x = Math.abs(n)
    let resolt = 0
    let sign = 1
    if (n < 0) sign = -1
    while (x > 1) {
        if (x < 100) {
            x-- -
                resolt++
        } else if (x < 100000) {
            x -= 100
            resolt += 100
        } else {
            x -= 100000
            resolt += 100000
        }
    }
    if (sign === 1) return (resolt * sign)
    else return (resolt * sign)

}
