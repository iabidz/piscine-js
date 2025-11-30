// function letterSpaceNumber(str){
//     const REGEX=/[a-zA-Z] \d(?!\d)(?!\w)/;
//     const resolt=[]
//     for (let i=0;i<str.length;i++){
//         if (i+2<=str.length&&REGEX.test(str.slice(i,i+4))){
//             console.log(str[i])
//             resolt.push(str.slice(i,i+3))
//             i=+3
//             continue
//         }
//     }
//     return resolt
// }
function letterSpaceNumber(str) {
   
    const regex = /[a-zA-Z] \d(?!\d)(?!\w)/g;
    return str.match(regex) || [];
}

//console.log(letterSpaceNumber("It's 20 past 3"));


        