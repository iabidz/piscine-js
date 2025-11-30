function ionOut(str){
    ///(?<=[t])ion(?![a-zA-Z])(?=)/g;
    const regex=/\w+[t](?=ion)/g;
    return str.match(regex)||[]
}

