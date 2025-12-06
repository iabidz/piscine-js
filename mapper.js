function map(arr,func){
    let repons=[]
    for (let i=0;i<arr.length;i++){
        // (ele
        // ment, index , array )
       repons.push(func(arr[i],i,arr))
    }
    return repons
}