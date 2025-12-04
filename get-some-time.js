function firstDayWeek(week, year) {
    let dd = new Date(year).getDay()
    
    let d = new Date(year)
    if (week === 1 ) return form(new Date(year))
        let day = week * 7
    
   // console.log(day);
    d.setDate(day)
    if (d.getDay() !== 1) {
        d.setDate(d.getDate() - d.getDay())
    }

    return form(d)


}
function form(d) {
    d.setDate(d.getDate() +1)
    console.log(d.getFullYear());
    
    let yyyy = d.getFullYear() + ''
    let mm = d.getMonth() + 1 + ''
    let dd = d.getDate() + ''
    console.log(dd,mm,yyyy);
    
    return dd.padStart(2, "0") + "-" + mm.padStart(2, "0") + "-" + yyyy

}
