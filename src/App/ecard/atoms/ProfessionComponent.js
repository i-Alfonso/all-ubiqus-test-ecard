import React from "react";

export function ProfessionComponent({data, messages}){

    return(
        data.profession&&
        <div className="profession component">
            <p itemProp="jobTitle" className="profession-occupation">{data.profession&&data.profession.professionJobTitle}</p>
            {data.profession.codeRegLicense&&
                messages&&<p className="profession-license">
                    {messages.eCard.codeRegLicense||"Professional License: "}
                    {data.profession.codeRegLicense}
                </p>}
        </div>
    );
}
