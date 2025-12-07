function getArchitects() {
    const a = document.getElementsByTagName("a")
    const architects = [];
    const nonArchitects = [];
    for (let p of a){
        if (p.classe==="classical"){
            architects.push(p)
        }else{
            nonArchitects.push(p)
        }
    }
    return [architects,nonArchitects]

}