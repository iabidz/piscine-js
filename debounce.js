function debounce(func, wait = 0) {
    let id;
    return function (...arg) {
        if (id !== undefined) {
            clearTimeout(id)
        }
        id = setTimeout(() => func(...arg), wait)
    }
}
function opDebounce(func, wait = 0, obj = {}) {
    let leading = obj.leading || false
    let id
    return function (...arg) {
        if (!id && leading) {
            func(...arg)
        }
        clearTimeout(id)
        id = setTimeout(() => {
            id = null
        }, wait)
    }
}

// const add = (arr, el) => arr.push(el)
// console.log(opDebounce(add, 40));
