function isFriday(date){
    
    return date.getDay()===5
}
function isWeekend(date){
    return date.getDay()===6
    
}
function isLeapYear(date){
    date=date.getFullYear()
    return (date%4===0&&date%100!==0)||date%400===0
    
}
function isLastDayOfMonth(date){
    month.setDate(date.getDate()+1)
    return (month.getMonth!==date.getMonth())
}
console.log(isLastDayOfMonth(new Date('2020-02-29')));
