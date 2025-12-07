function getArchitects() {
    const architects = document.querySelectorAll("a")
    const nonArchitects = document.querySelectorAll("span")
    return [architects,nonArchitects]

}
function getClassical(){
    const classical=document.querySelectorAll("a.classical")
     const nonClassical=document.querySelectorAll("a:not(.classical)")
     return [classical,nonClassical]
}