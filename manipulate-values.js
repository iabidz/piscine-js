function filterValues(obj, func) {
    let resolt = {}
    for (let key in obj) {
        if (func(obj[key])) {
            resolt[key] = obj[key]
        }
    }
    return resolt
}
function mapValues(obj, func) {
    let resolt = {}
    for (let key in obj) {
        resolt[key] = func(obj[key])
    }
    return resolt
}
function reduceValues(obj, func, acc=0) {
    let result;
    for (let key in obj) {
        if (result === undefined) {
            result = nc(acc, obj[key])
        } else {

            result = func(result, obj[key])
        }
    }
    return result
}
console.log(reduceValues());


