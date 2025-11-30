let vowels = /[AaEeIiOoUu]/

function vowelDots(str) {
    let resolt = ""
    for (let i = 0; i < str.length; i++) {
        resolt += str[i]
        if (vowels.test(str[i])) {
            resolt += "."
        }

    }
    return resolt
}
console.log(vowelDots('something'))