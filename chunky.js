function chunk(arr,siz){
    const resolt =[]

    for (let i = 0 ; i<arr.length ; i+=siz){
        resolt.push(arr.slice(i,i+siz))
    }
    return resolt
    
}
