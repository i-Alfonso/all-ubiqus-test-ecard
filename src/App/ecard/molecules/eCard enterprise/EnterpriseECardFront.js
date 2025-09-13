import React from "react";
import { OrganizationInfoComponent } from "../../atoms/OrganizationInfoComponent";
import { OrganizationLogoComponent } from "../../atoms/OrganizationLogoComponent";

export function EnterpriseECardFront({ data, notInteractable }) {
  return (
    <div className='ecard-front enterprise'>
      <OrganizationLogoComponent data={data} />
      <OrganizationInfoComponent data={data} />
      
      {data.webpageLink && (
        notInteractable?(
        <p className='webpage-link component'>
          {data.webpageLink}
        </p>):
        (<a href='/' target="_blank" rel="norefferer" className='webpage-link component'>
        {data.webpageLink}
        </a>
        ))}
    </div>
  );
}
