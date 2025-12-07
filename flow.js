function flow(func){
    return function(...arge){
        let resolt=func[0](...arge)
        for (let i= 0;i<func.length;i++){
            resolt=func[i](resolt)
        }
        return resolt

    }


}

  