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

function opThrottle(func,wait,{trailing,leading}={}){
    let id;
    return function(...arg){
        
    }
}