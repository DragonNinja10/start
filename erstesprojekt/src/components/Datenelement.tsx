import React from 'react';
type Datenprops={
    index:number;
    text:string;
}
export default function Datenelement({index, text}:Datenprops){
    return(
        <p key={index}>{text}</p>
    )
}