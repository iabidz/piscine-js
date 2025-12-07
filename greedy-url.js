function getURL(str){
    const regex=/https?:\/\/[\S]+/g
    return str.match(regex)||[]
}
function greedyQuery(str){
     const regex=/https?:\/\/\S+\?(?:\S+=\S+)(?:&\S+=\S+){2,}/g
    return str.match(regex)||[]

}
function notSoGreedy(str){
    const regex=/https?:\/\/[\S]+\/\w+\/\w+(\/\w+)?/g
    return str.match(regex)||[]

}
//  const $greedyQuery = [
//   'http://hummm/how?how=come&same=[123,21]&you=nextperson&id=123312&next=123DSAD&ok=true&notOk=true',
//   'http://www.example.com/mypage.html?crcat=test&crsource=test&crkw=buy-a-loteasy',
//   'https://www.notherExample.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot&id=3&qwe=ty',	
//   'http://www.example.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot',
// ]

 //console.log(greedyQuery( 'http://www.example.com/mypage.html?crcat=testcrsource=test&crkw=buy-a-loteasy',));
