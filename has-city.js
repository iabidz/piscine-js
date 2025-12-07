function hasCity(country,cities){
    return function(city){
        for (let i=0 ;i<cities.length;i++){
            if (cities[i]===city)return city+" is a city from "+country
        }
        return city+" is not a city from "+country
    }
    
}


// console.log((hasCity('France', [
//     'Bordeaux',
//     'Paris',
//     'Lille',
//     'Lyon',
//     'Marseille',
//     'Saint-Étienne',
//   ]))('Beijing')
// )