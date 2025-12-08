  export const classs = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
]

  let i = 0
 let updwn=false
 //const classs = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
export function pimp() {

   console.log(updwn);
   const button = document.getElementsByClassName('button')[0]
    if (i === classs.length) {
        button.classList.add('unpimp')
        updwn=false
        
    }else if (i===0){
        button.classList.remove('unpimp')
        updwn=true

    }
    if(updwn){
        button.classList.add(classs[i])
        i++
    }else{
        button.classList.remove(classs[i])
        i--
    } 
    
    
}