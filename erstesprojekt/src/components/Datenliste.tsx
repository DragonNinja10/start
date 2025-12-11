import React from "react";
import MyElement from "./Datenelement";

type Datenprops={
    daten:string[];
}

export default function Datenliste({daten}:Datenprops){

    return(
        <>
        {
            daten.map((text,index)=>(
                <MyElement index={index} text={text} />
            ) )
        }
        </>
    )
}