export function getArchitects() {
    const architects = document.querySelectorAll("a")
    const nonArchitects = document.querySelectorAll("span")
    return [architects,nonArchitects]

}
export function getClassical(){
    const classical=document.querySelectorAll("a.classical")
     const nonClassical=document.querySelectorAll("a:not(.classical)")
     return [classical,nonClassical]
}
export function getActive(){
    const active=document.querySelectorAll("a.classical.true")
    const nonactive=document.querySelectorAll("a.classical.false")
    return [active,nonactive]
}