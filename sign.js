function sign(n){
    if (n>0){
        return 1
    }else if (n<0){
        return -1
    }else{
        return 0
    }
    
}
function sameSign(x,y){  
    return sign(x)===sign(y)
}

