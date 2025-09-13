import React from "react";
import EmailIcon from "./images/email-icon.png";

export function EmailComponent({data}){

    return(
        data.ecardEmail.email&&
        <div className="email component">  
            <a 
            id="back-email"  
            itemProp="email" 
            className="emailto" 
            href={`mailto:${data.ecardEmail.email}`}>
                <img className="ecard-icon" src={EmailIcon} alt=""/>
                {data.ecardEmail.email}
            </a>
        </div>
    );

}
