function firstDayWeek(week,year){
    let dd= new Date(year).getDay()
    
   let d=new Date(year)
    if (week===1) return form(new Date(year))
         let day=week*7
    d.setDate(day)
    if (d.getDay()!==1){
        d.setDate(d.getDate()-d.getDay())
    }
    
    return form(d)

    
}
function form(d){
    let yyyy= d.getFullYear()+''
    let mm=d.getMonth()+1+''
    let dd=d.getDate()+''
    return dd.padStart(2,"0")+"-"+mm.padStart(2,"0")+"-"+yyyy

}


console.log(firstDayWeek(1, '1000'))