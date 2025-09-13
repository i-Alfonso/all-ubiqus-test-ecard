import React from "react";
import { ContactComponent } from "../ContactComponent/ContactComponent";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { OrganizationLogoComponent } from "../../atoms/OrganizationLogoComponent";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";
import { SocialMediaLinksComponent } from "../../atoms/SocialMediaLinksComponent";

export function EnterpriseECardBack({ data }) {
  return (
    <div className='ecard-back enterprise'>
      <div className='upper-data-wrapper'>
        <OrganizationLogoComponent data={data} />
        <SocialMediaLinksComponent data={data} />
      </div>

      <div className='lower-data-wrapper'>
        <div className='identity-data-wrapper'>
          <IdentityComponent data={data} />
          <ProfessionComponent data={data} />
        </div>

        <ContactComponent data={data} />
      </div>
    </div>
  );
}
