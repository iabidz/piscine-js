function indexOf(array,value,indexFrom){
    if (indexFrom<0)indexFrom=0
    for (let i=indexFrom;i<array.length;i++){
        if (array[i]===value)return i
    }
    return -1
}
function lastIndexOf(array,value,indexFrom){
   
    if (indexFrom>=array.length)indexFrom=array.length-1
    for (let i=array.length;i>0;i--){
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


