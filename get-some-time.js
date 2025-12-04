function firstDayWeek(week, year) {
    let dd = new Date(year).getDay()

    let d = new Date(year)
    if (week === 1) {  
        d.setDate(d.getDate() + 1)
        //d.setMonth(d.getMonth()+1)
        return form(d)

    }
    let day = week * 7

   
    d.setDate(day)
    if (d.getDay() !== 1) {
        d.setDate(d.getDate() - d.getDay())
    }

    return form(d)


}
function form(d) {
    let yyyy = d.getFullYear() + ''
    let mm = d.getMonth() + 1 + ''
    let dd = d.getDate() + ''
    return dd.padStart(2, "0") + "-" + mm.padStart(2, "0") + "-" + yyyy.padStart(4,"0")
}
console.log(firstDayWeek(52,'1000'));
