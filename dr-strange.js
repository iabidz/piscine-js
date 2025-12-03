function addWeek(date) {
    let week=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','secondMonday','secondTuesday','secondWednesday','secondThursday','secondFriday','secondSaturday','secondSunday']
    let Epoch =new Date("0001-01-01")
    return week[((date-Epoch)/(1000*60*60*24))%14]

}

 function timeTravel(Date){
    Date.date.setHours(Date.hour)
    Date.date.setMinutes(Date.minute)
    Date.date.setSeconds(Date.second)

    return Date.date
 }
// const gg=({
//       date: new Date('2020-05-29 23:25:22'),
//       hour: 21,
//       minute: 22,
//       second: 22,
//     })


// console.log(timeTravel(gg))