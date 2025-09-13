import React from "react";
import { CustomTextComponent } from "../../atoms/CustomTextComponent";
import "./AdvertisingECardPrint.scss";
import { OrganizationLogoComponent } from "../../atoms/OrganizationLogoComponent";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";
import { ContactComponent } from "../../molecules/ContactComponent/ContactComponent";
import { QRCodeComponent } from "../../atoms/QRCodeComponent";
import { PrintSocialMedia } from "../../atoms/PrintSocialMedia";

export const AdvertisingECardPrint = ((props) => {

  return (
    <div className="print-container-advertising">
      <div className="ecard-front">
        <CustomTextComponent data={props.data} />
      </div>
      <div className="ecard-back">
        <div className="column-wrapper">
          <OrganizationLogoComponent data={props.data} />
          <IdentityComponent data={props.data} />
          <ProfessionComponent data={props.data} messages={props.messages} />
          <ContactComponent data={props.data} />
        </div>
        <div className="column-wrapper">
          <QRCodeComponent />
          <PrintSocialMedia data={props.data} />
          {props.data.webpageLink && <p className='webpage-link component'>{props.data.webpageLink}</p>}
        </div>
      </div>
    </div>
  );

});