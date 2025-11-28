function multiply(a, b){
    let n=0
    let x=a,y=b
    if (a<0)a=-a
    if (b<0)b=-b
    while ( b!=0){
    b-=1
     n+=a
   }
    if (x<0&&y>0||y<0&&x>0)n=-n
   return n
}
function divide(a, b){
   let i
   let x=a,y=b
    if (a<0)a=-a
    if (b<0)b=-b
    for (i=0;a>=b;i++){
        a-=b
    }
    if (x<0&&y>0||y<0&&x>0)i=-i
    return i
    
}
function modulo(a, b){
    let i;
    let x=divide(a,b)
    let y=multiply(b,x)
    return a-y
}
