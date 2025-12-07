function flow(func){
    return function(...arge){
        let resolt=func[0](...arge)
        for (let i= 1;i<func.length;i++){
            resolt=func[i](resolt)
        }
        return resolt

    }


}
// const sub32 = (el) => el - 32
// const mult5 = (el) => el * 5
// const div9 = (el) => el / 9
// const roundDown = (el) => Math.floor(el)


//   const f = flow([sub32, mult5, div9, roundDown])

//   console.log(f(32));
  