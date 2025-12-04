function firstDayWeek(week, year) {
    let dd = new Date(year).getDay()

    let d = new Date(year)
    if (week === 1) {
        console.log("ffff");
        
        d.setDate(d.getDate() + 1)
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
    

    let yyyy = d.getUTCFullYear() + ''
    let mm = d.getUTCMonth() + 1 + ''
    let dd = d.getUTCDate() + ''

    return dd.padStart(2, "0") + "-" + mm.padStart(2, "0") + "-" + yyyy

}
console.log(firstDayWeek(52,'1000'));
