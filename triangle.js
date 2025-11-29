function triangle(chars, height){
    let str="", s =""
    for (let i=1;i<=height;i++){
        
        s+=chars
        str+=s
        if (i!==height)str+="\n"
        
    }
    return str
}
