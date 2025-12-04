function matchCron(str,date){
    let spl=str.split(" ")
    if (spl[0]!=="*") if (date.getMinutes()!== Number(spl[0]))return false
    
    if (spl[1]!=="*")if (date.getHours()!== Number(spl[1]))return false
    if (spl[2]!=="*")if (date.getMonth()-1!== Number(spl[2]))return false
    if (spl[3]!=="*")if (date.getFullYear()!== Number(spl[3]))return false
    if (spl[4]!=="*")if (date.getDay()!== Number(spl[4]))return false
    return true
}