function multiply(a, b){
    let n=0
   for (let i=0;i<b;i++){
    n+=a
   }
   return n
}
function divide(a, b){
   let i;
    for (i=0;a>=b;i++){
        a-=b
    }
    return i
    
}
function modulo(a, b){
    let i;
    for (i=0;a>=b;i++){
        a-=b
    }
    if (a>0){
        return a-b
    }
    return 0
}
