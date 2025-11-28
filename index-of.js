function indexOf(array,value,indexFrom=0){
    
    for (let i=indexFrom;i<array.length;i++){
        if (array[i]===value)return i
    }
    return -1
}
function lastIndexOf(array,value,indexFrom=array.length-1){
   
    for (let i=indexFrom;i>=0;i--){
        console.log(array[i],"===",value)
        if (array[i]===value)return i
    }
    return -1
}
function includes(array,value){
    for (let i=indexFrom;i<array.length;i++){
        if (array[i]===value)return true
    }
    return false
}
console.log(lastIndexOf([t, 0, 0, t], t))

