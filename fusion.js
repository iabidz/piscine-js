function fusion(obj1, obj2) {
    let resolt = {}
    for (let key in obj1) {
        if (key in obj2) {
            if (typeof obj2[key] === 'string' && typeof obj1[key] === 'string') {
                resolt[key] = obj1[key] + " " + obj2[key]
            } else if (typeof obj2[key] === 'number' && typeof obj1[key] === 'number') {
                resolt[key] = obj1[key] + obj2[key]
            } else if (Array.isArray(obj1[key])&&Array.isArray(obj2[key])) {
                resolt[key]=[...obj1[key],...obj2[key]]

            }else if (typeof obj1[key]==='object'&&!Array.isArray(obj1[key])&&obj1[key]!==null&&typeof obj2[key]==='object'&&!Array.isArray(obj2[key])&&obj2[key]!==null){
                resolt[key]=fusion(obj1[key],obj2[key])   
            }else{
                resolt[key]=obj2[key]
            }
        }else{
            resolt[key]=obj1[key]
        }
    }
    for (let key in obj2){
        if (!(key in obj1)){
            resolt[key]=obj2[key]
        }
    }
    return resolt
}
// console.log(fusion(
//       { arr: [], arr1: [1] },
//       { arr: [12, 3], arr1: [2, 3], arr2: ['2', '1'] }
//     ))