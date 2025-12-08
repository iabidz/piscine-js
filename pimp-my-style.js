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
 let up=true
 //const classs = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
export function pimp() {

   console.log(i,!up);
   console.log(i,up);
   const button = document.getElementsByClassName('button')[0]
    if(up){
        button.classList.add(classs[i])
        if(i===classs.length-1){
            button.classList.add('unpimp')
            up=false
        }
        i++
    }
    if(!up){
        button.classList.remove(classs[i])
         if (i===0){
            button.classList.remove('unpimp')
            up=true
         }
        i--
    } 
    

}