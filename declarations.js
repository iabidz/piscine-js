const escapeStr="` \\ / \" '"
const arr= [ 4 ,'2']

const obj ={
    str :"",
    num :0,
    bool :true,
    undef : undefined
}
Object.freeze(obj)
const nested={
    arr:[4,undefined,'2'],
    obj:{
        str:"",
        num:0,
        bool:true
    }
}
Object.freeze(nested)
Object.freeze(nested.obj)
Object.freeze(nested.arr)

