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
        
        updwn=false
        
    }else if (i<0){
        
        updwn=true

    }
    if(updwn){
        button.classList.add(classs[i])
        if(i===classs.length-1)button.classList.add('unpimp')

       
        i++
    }else{
        button.classList.remove(classs[i])
         if (i==0)button.classList.remove('unpimp')
        i--
    } 
    
    
}