function countLeapYears(){
   
    let yyyy=date.getFullYear()
    let cont=0
    for (let i=1 ; i<yyyy; i++){
        if (i%4==0){
            if (i%100==0 && i%400==0){
                cont++
                continue
            }
         if (i%100==0){
            continue
         }
         cont++
        }
    }
    return cont


}
