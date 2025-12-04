function firstDayWeek(week, year) {
    
    const jan1=new Date(year+'-01-01')
    let dd = jan1.getDay()
 
    if (dd === 0) dd=7
    const week1 = new Date(jan1)
    week1.setDate(jan1.getDate()-(dd-1))

    const result=new Date(week1)
    result.setDate(week1.getDate()+(week-1)*7)

    if (result.getFullYear()<Number(year)) {
        return "01-01-"+year
    }

    return form(result)


}
function form(d) {
    let yyyy = d.getFullYear() + ''
    let mm = d.getMonth() + 1 + ''
    let dd = d.getDate() + ''
    return dd.padStart(2, "0") + "-" + mm.padStart(2, "0") + "-" + yyyy.padStart(4,"0")
}
console.log(firstDayWeek(52,'1000'));
