function indexOf(array,value,indexFrom=0){
    
    for (let i=indexFrom;i<array.length;i++){
        if (array[i]===value)return i
    }
    return -1
}
function lastIndexOf(array,value,indexFrom=array.length-1){
   
    for (let i=indexFrom;i>0;i--){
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
console.log(lastIndexOf([ 1,2, 3, 4, 5,1, 4, 3, 2, 1], 1,3))

