function filterShortStateName(arr) {
    return arr.filter((str => str.length < 7))
}


console.log(filterShortStateName(['gfmlgg','ddddddd',"ffffffffff"]));

function filterStartVowel(arr) {
    const regex = /^\s*[aeiou]/i
    return arr.filter(str => regex.test(str))

}
function filter5Vowels(arr) {
    const regex = /[aeiou]/ig
    return arr.filter(str => str.match(regex).length >= 5)
}
function filter1DistinctVowel(arr) {
    const regex = /[aeiou]/ig
    return arr.filter(str => {
        let s = new Set(str.toLowerCase().match(regex))
        return s.size === 1
    })
}
function multiFilter(arr) {
    const regexNot = /^[^aeiou]/i
    const regex = /[aeiou]/ig

    return arr.filter(obj => {
        let t = false
        if (new Set(obj.tag.match(regex)).size === 1) t = true
        return obj.capital.length > 7 && regexNot.test(obj.name) && t && obj.region != "South"
    })


}




