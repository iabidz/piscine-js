export function words(str){
    return str.split(' ')

}
export function sentence(str){
    return str.join(' ')
    
}
export function yell(str){
    return str.toUpperCase()
    
}
export function whisper(str){
    return '*'+str.toLowerCase()+'*'

    
}
export function capitalize(){
    return str(0).toUpperCase()+str(1).toLowerCase()
    
}


console.log(words("hi i a m i lyas"))