function longWords(arr) {
    return arr.every((str) => typeof str === 'string' && str.length > 4)
}
function oneLongWord(arr) {
    return arr.some((str) => typeof str === 'string' && str.length > 9)
}
function noLongWords(arr){
    return arr.every((str) => typeof str === 'string' && str.length <7)
}
