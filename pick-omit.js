
function pick(obj,str){
    let resolt={}
    let arr=[]
    if (typeof str==='string')arr[0]=str
    else arr=str
    for (let i=0;i<arr.length;i++){
        if (Object.hasOwn(obj,arr[i])){
            resolt[arr[i]]=obj[arr[i]]
        }
    }
    return resolt
}
function omit(obj,str){
    let resolt={}
    let arr=[]
    if (typeof str==='string')arr[0]=str
    else arr=str
    for (let key in obj){
        if(!arr.includes(key)){
            resolt[key]=obj[key]
        }
    }
    return resolt
}

// const car={ brand: 'lenovo', ram: '32GB', processor: 'i7 8th Gen' }
// console.log(pick(car,'processor'));

