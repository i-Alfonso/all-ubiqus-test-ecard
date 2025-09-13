import React from "react";

export function OrganizationInfoComponent ({data}) {

    return(
        <div className="organization-info component">
            {data.ecardOrganization.companyName&&<p className="organization-name">{data.ecardOrganization.companyName}</p>}
            {data.ecardOrganization.data&&<p className='organization-data'>{data.ecardOrganization.data}</p>}
            {data.ecardOrganization.slogan&&<p className='slogan'>{data.ecardOrganization.slogan}</p>}
        </div>   
    );

}
