export function generateLetters(){
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    console.log(alphabet.length);
    

    for (let i =0;i<120;i++){
        const letter=alphabet[(i*5)%26]
        let size=11+i+"px"
        const div=document.createElement('div')
        div.textContent=letter
       div.style.fontSize=size
        document.body.append(div)
        if (i<40){
            div.style.fontWeight=300
        }else if (i<80){
            div.style.fontWeight=400
        }else{
            div.style.fontWeight=600
        }

    }
}