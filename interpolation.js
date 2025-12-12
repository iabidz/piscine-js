function interpolation({ step, start, end, callback, duration }) {

    let increment = (end - start) / step
    let delay = duration / step

    for (let i = 1; i <= step; i++) {

        //console.log(x,y);

        setTimeout(() => {
            let x = start + increment * (i-1)
            let y = delay * i
            callback([x, y])
        }, delay * i)
    }
}
// console.log(interpolation({
//     step: 5, start: 0, end: 1, callback: console.log,
//     duration: 10
// }));
