function pyramid(chars, height){
    const base=height*2-1,hafe=height-1
    let resolt=""
    let len=chars.length
    
    for (let i = 0;i<height;i++){
        resolt+=" ".repeat((height-i-1)*len)+chars.repeat(2 * i + 1)
        if(i<height-1)resolt+="\n"
    }
    return resolt

}