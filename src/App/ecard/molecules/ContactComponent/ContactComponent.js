import React from "react";
import { PhoneComponent } from "../../atoms/PhoneComponent";
import { EmailComponent } from "../../atoms/EmailComponent";
import { AddressComponent } from "../../atoms/AddressComponent/AddressComponent";
import "./ContactComponent.scss";

export function ContactComponent({data}){
    return(
        data&&
        <div className="contact">
            {data.phone&&<PhoneComponent data={data}/>}
            {data.ecardEmail&&<EmailComponent data={data}/>}
            {data.ecardAddress&&<AddressComponent data={data}/>}
        </div>
    );
}
