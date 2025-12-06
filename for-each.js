function forEach(arr,func) {
    for (let i=0;i<arr.length;i++){
        // (element, index , array )
        func(arr[i],i,arr)
    }
}

