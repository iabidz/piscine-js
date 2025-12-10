function filterKeys(obj, func) {
    let result = {}
    for (let key in obj) {
        if (func(key)) {
            result[key] = obj[key]
        }
    }
    return result
}
function mapKeys(obj, func) {
    let result = {}
    for (let key in obj) {

        result[func(key)] = obj[func(key)]
    }
    return result
}
function reduceKeys(obj, func, acc) {
    let result;
    for (let key in obj) {
        if (result === undefined) {
            result = func(acc, key)
        } else {

            result += func(result, key)
        }
    }
    return result
}