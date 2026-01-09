import { useEffect, useState } from "react";

function useCurrencyInfo(currency){
    const [data,setData] = useState({});
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((reponse)=>reponse.json())
        .then((reponse)=>setData(reponse[currency]))
    },[currency])
    return data
}

export default useCurrencyInfo;