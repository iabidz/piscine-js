function matchCron(str,date){
    let spl=str.split(" ")
    if (spl[0]!=="*") if (date.getMinutes()!== spl[0])return false
    
    if (spl[1]!=="*")if (date.getHours()!== spl[1])return false
    if (spl[2]!=="*")if (date.getMonth()!== spl[2])return false
    if (spl[3]!=="*")if (date.getFullYear()!== spl[3])return false
    if (spl[4]!=="*")if (date.getDay()!== spl[4])return false
    return true
}