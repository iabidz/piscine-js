function debounce(func, wait = 0) {
    let id;
    return function (...arg) {
        let arr = [...arg]
        if (id !== undefined) {
            clearTimeout(id)
        }
        id = setTimeout(() => func(...arg), wait, ...arg)
    }
}
function opDebounce(func, wait = 0, obj={}) {
    let leading= obj.leading ||false
    let hi = false;
    return function (...arg) {
        if (!hi,leading) {
            func.apply(this, arg)
            hi =true
        }
        if (obj!==null&&obj.leading){
            setTimeout(() => {
                hi = false
            }, wait)
        }
    }
}
// const add = (arr, el) => arr.push(el)
// console.log(opDebounce(add, 40));
