export function dogYears(planet,seconds){

const orbitalEarthSeconds=31557600
    const ordital= {
        earth:1.0,
        mercury:0.2408467,
        venus:0.61519726,
        mars:1.8808158,
        jupiter:11.862615,
        saturn:29.447498,
        uranus:84.016846,
        neptune:164.79132,

    }
    const earthSeconds=seconds/ordital[planet]
    const earthYears=earthSeconds/orbitalEarthSeconds
    const dogYears=earthYears*7
    return Number(dogYears.toFixed(2))


    
}

console.log(dogYears('mercury', 2134835688))