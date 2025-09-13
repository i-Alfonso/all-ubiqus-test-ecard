import React from "react";

export function OrganizationLogoComponent ({data}){

    return(
        <div className="logo-container component">
            {data.ecardLogoImage&&<img className="company-logo" src={data.ecardLogoImage.logo.url||""} alt={`${(data.ecardOrganization&&data.ecardOrganization.companyName)||""} company logo`}/>}
        </div>
    );
    
}
