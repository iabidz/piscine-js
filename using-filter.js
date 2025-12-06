function filterShortStateName(arr){
    return arr.filter((str=> str.length<7))
}
function filterStartVowel(arr){
    const regex=/^\s*[aeiou]/i
    return arr.filter(str=>regex.test(str))

}
function filter5Vowels(arr){
    const regex=/[aeiou]/ig
    return arr.filter(str=>str.match(regex).length>=5)
}
function filter1DistinctVowel(arr){
    const regex=/[aeiou]/ig
    return arr.filter(str=>{
       let s =new Set(str.match(regex))
       return s.size===1
    })
}



console.log(filterShortStateName([ 'Alaska',
    'Hawaii',
    'Idaho',
    'Iowa',
    'Kansas',
    'Maine',
    'Nevada',
    'Ohio',
    'Oregon',
    'Texas',
    'Utah',]));
