import React from "react";
import { ContactComponent } from "../ContactComponent/ContactComponent";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { OrganizationLogoComponent } from "../../atoms/OrganizationLogoComponent";
import { SocialMediaLinksComponent } from "../../atoms/SocialMediaLinksComponent";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";

export function AdvertisingECardBack({ data }) {
  return (
    <div className='ecard-back advertising'>
      <div className='row-wrapper-upper'>

        <div className='ecard-back-column-wrapper'>
          <div className='identity-data-wrapper'>
            {data.identity && <IdentityComponent data={data} />}
            <ProfessionComponent data={data} />
          </div>

          <ContactComponent data={data} />
        </div>
        <SocialMediaLinksComponent data={data} />
        <OrganizationLogoComponent data={data} size="medium" />

      </div>
      <div className='row-wrapper-lower'>
        <SocialMediaLinksComponent data={data} />
        {data.webpageLink && <a href='/' target="_blank" rel="norefferer" className='webpage-link component'>{data.webpageLink}</a>}
      </div>

    </div>
  );
}
