function get(scr,path){
    const keys=path.split('.')
    for (let key of keys){
        if (scr == null||!(key in scr)){
            return undefined
        }
        scr=scr[key]
    }
    return scr
}