function citiesOnly(obj) {
    return obj.map(obj => obj.city)
}

function upperCasingStates(arr) {
    return arr.map((i)=>{
        let spl = i.split(" ")
        let cap1 = []

        for (let j = 0; j < spl.length; j++) {
            let word = (spl[j][0].toUpperCase()) + (spl[j].slice(1).toLowerCase())
            cap1.push(word)
        }
        cap1 = cap1.join(" ")
        return cap1 
    })
    
        
}
function fahrenheitToCelsius(fahrenheit) {
    return fahrenheit.map((f) => fToC(f))
}
function fToC(f) {
    num = f.split("°F")
    return (Math.floor((num[0] - 32) / (9 / 5)) + '°c')
}

function trimTemp(obj) {
    return obj.map(o => {
        o.temperature = o.temperature.replaceAll(" ", "")
        return o
    })
}

function tempForecasts(arr) {
    return arr.map(obj => {
        obj.temperature=checkIfCOrF(obj.temperature)
        obj.city=upper(obj.city)
        obj.state=upper(obj.state)
        return obj.temperature+" in "+obj.city+", "+obj.state

    })

}
function upper(str){
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

function checkIfCOrF(tem) {
    tem=tem.replaceAll(" ", "")
    let spl=tem.split('°')
    if (spl[1]==="C")return spl[0]+'°Celsius'
    return (Math.floor((spl[0] - 32) / (9 / 5)) + '°Celsius')
}

// console.log(tempForecasts([
//     {
//         city: 'Pasadena',
//         temperature: ' 101 °C',
//         state: 'california',
//         region: 'West',
//     },
// ])
// )

// console.log(citiesOnly([
//   { city: 'Los Angeles', temperature: '  101 °F   ' },
//   { city: 'San Francisco', temperature: ' 84 ° F   ' }
// ]));
//console.log(fahrenheitToCelsius(['68', '59', '25']));
// console.log(trimTemp([
//     { city: 'Los Angeles', temperature: '  101 °F   ' },
//     { city: 'San Francisco', temperature: ' 84 ° F   ' },
// ])
// )
console.log(upperCasingStates(['alabama', 'new jersey']));
