function interpolation(step, start, end, callback, duration) {

    let increment = (end - start) / step
    let delay = duration / step

    for (let i = 1; i <= step; i++) {

        setTimeout(() => {
            let x = start+increment * (i-1)
            let y = delay * i
            callback([x, y])
        }, delay*i)
    }
}
