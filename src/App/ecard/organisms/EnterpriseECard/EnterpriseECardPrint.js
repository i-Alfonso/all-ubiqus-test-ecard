import React from "react";
import { OrganizationLogoComponent } from "../../atoms/OrganizationLogoComponent";
import { OrganizationInfoComponent } from "../../atoms/OrganizationInfoComponent";
import { PrintSocialMedia } from "../../atoms/PrintSocialMedia";
import { QRCodeComponent } from "../../atoms/QRCodeComponent";
import "./EnterpriseECardPrint.scss";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { ContactComponent } from "../../molecules/ContactComponent/ContactComponent";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";

export const EnterpriseECardPrint = ((props) => {
  return (
    <div className="print-container-enterprise">
      <div className="ecard-front">
        <OrganizationLogoComponent data={props.data} />
        <OrganizationInfoComponent data={props.data} />
        {props.data.webpageLink && <p className='webpage-link component'>{props.data.webpageLink}</p>}
      </div>
      <div className="ecard-back">
        <div className="row-wrapper">
          <PrintSocialMedia data={props.data} />
          <QRCodeComponent/>
        </div>
        <div className="row-wrapper">
          <div className="column-wrapper">
            <IdentityComponent data={props.data}/>
            <ProfessionComponent data={props.data} messages={props.messages}/>
          </div>
          <ContactComponent data={props.data}/>
        </div>
      </div>

    </div>
  );
});
