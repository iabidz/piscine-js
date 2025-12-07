function getArchitects() {
    const a = document.querySelectorAll("*")
    const architects = [];
    const nonArchitects = [];
    for (let p of a){
        if (p.tagName==="a"){
            architects.push(p)
        }else{
            nonArchitects.push(p)
        }
    }
    return [architects,nonArchitects]

}