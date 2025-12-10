
function filterEntries(obj, func) {
    let resolt = {}
    for (let i in obj) {
        if (func([i, obj[i]])) {
            resolt[i] = obj[i]
        }
    }
    return resolt
}
function mapEntries(obj, func) {
    let result = {}
    for (let i in obj) {
        const [k, v] = func([i, obj[i]])
        result[k] = v
    }
    return result
}
function reduceEntries(obj, func, acc) {
    for (let i in obj) {
        acc = func(acc, [i, obj[i]])
    }
    return acc
}
function totalCalories(cart) {
  let calo= reduceEntries(cart, (acc, [item, grams]) => {
    const calPer100 = nutritionDB[item].calories
    return acc + (grams / 100) * calPer100
  }, 0)
  return Number(calo.toFixed(1))
}
function lowCarbs(cart) {
  return filterEntries(cart, ([item, grams]) => {
    const carbsPer100 = nutritionDB[item].carbs
    const totalCarbs = (grams / 100) * carbsPer100
    return totalCarbs < 50
  })
}
function cartTotal(obj){
  return mapEntries(obj, ([key,grams])=>{
    const nutrition = nutritionDB[key]
    const totals = {}
    for (const [nutrient, amount] of Object.entries(nutrition)){
      totals[nutrient] = Number((amount * grams / 100).toFixed(3))
    }
    return [key, totals]
  })
}

// const groceriesCart = { orange: 500, oil: 20, sugar: 480 }

// console.log('Total calories:', totalCalories(groceriesCart))
// // console.log('Low carbs:', lowCarbs(groceriesCart))
// // console.log('Cart total:', cartTotal(groceriesCart))
