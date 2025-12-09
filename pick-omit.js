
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
    let keys=Object.keys(obj)
    if (typeof str==='string')arr[0]=str
    else arr=str
    for ( let i=0;i<keys.length;i++){
        if(!arr.includes(keys[i])){
            resolt[keys[i]]=obj[keys[i]]
        }
    }
    return resolt
}

const car={ brand: 'lenovo', ram: '32GB', processor: 'i7 8th Gen' }
console.log(omit({ something: 5, __proto__: { d: 6 } },'something'));

