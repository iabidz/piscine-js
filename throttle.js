function throttle(func, wait = 0){
    let id
    return function (...arg) {
        if (!id) {
            func(...arg)
            id = setTimeout(() => {
                id = null
            }, wait)
        }
    }
}

function opThrottle(func,wait,obj={}){
    let leading = obj.leading || false
    let trailing = obj.leading||false
    let id
    return function (...arg) {
        if (!id) {
            if (leading) func(...arg)
            id = setTimeout(() => {
                if (!leading)func(...arg)
                id = null
            }, wait)
        }
    }
}