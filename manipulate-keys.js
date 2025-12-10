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

        result[func(key)] = obj[key]
    }
    return result
}
function reduceKeys(obj, func, acc) {
    let result = "";
    let a = false

    if (acc !== undefined) {
        result = acc
        a = true
    }
    for (let key in obj) {
        if (!a) {
            result = key
            a = true
        } else {
            result = func(result, key)
        }
    }
    return result
}
