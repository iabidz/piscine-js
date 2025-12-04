function firstDayWeek(week,year){
    let dd= new Date(year).getDay()
    
    d=new Date(year)
    if (week===1&&dd===1) return(new Date(year))
        day=week*7
    d.setDate(day)
    if (d.getDay()!==1){
        d.setDate(d.getDate()-d.getDay())
    }
    
    return d

    
}

console.log(firstDayWeek(1, '2000'))