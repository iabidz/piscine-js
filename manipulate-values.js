function filterValues(obj,func){
    let resolt={}
    for(let key in obj){
        if (func(obj[key])){
            resolt[key]=obj[key]
        }
    }
    return resolt
}
function mapValues(obj,func){
    let resolt={}
    for(let key in obj){
        resolt[key]=func(obj[key])
    }
    return resolt
}
function reduceValues(obj,func){
    let resolt;
    for(let key in obj){
        if (resolt===undefined){
            resolt=obj[key]
        }else{
            resolt=func(resolt,obj[key])
        }
    }
    return resolt
}