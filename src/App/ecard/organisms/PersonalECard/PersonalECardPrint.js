import React from "react";
import "./PersonalECardPrint.scss";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { PrintSocialMedia } from "../../atoms/PrintSocialMedia";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";
import { QRCodeComponent } from "../../atoms/QRCodeComponent";
import { ContactComponent } from "../../molecules/ContactComponent/ContactComponent";
import { buildStaticBackground } from "../../molecules/BackgroundBuilder";

export const PersonalECardPrint = ((props) => {

  let hasSocialMedia = false;
  let webpageLink;
  let hasWebsiteLink = false;

  React.useEffect(() => {
    buildStaticBackground(props.data);
  }, [props])

  if (props.data["Web Site"]) {
    hasWebsiteLink = true;
    if (props.data["Web Site"].includes("https://") || props.data["Web Site"].includes("http://")) {
      webpageLink = props.data["Web Site"].split("://").pop();
    }
    else {
      webpageLink = props.data["Web Site"];
    }
  }

  if (props.data.socialMediaUserName.Facebook ||
    props.data.socialMediaUserName.Twitter ||
    props.data.socialMediaUserName.Whatsapp ||
    props.data.socialMediaUserName.Instagram ||
    props.data.socialMediaUserName.Linkedin ||
    props.data.socialMediaURLs.Facebook ||
    props.data.socialMediaURLs.Twitter ||
    props.data.socialMediaURLs.Whatsapp ||
    props.data.socialMediaURLs.Instagram ||
    props.data.socialMediaURLs.Linkedin) {
    hasSocialMedia = true;
  }

  return (
    <div className="print-container-personal">
      <div ref={props.frontRef} className="ecard-front static-bg-front">
        <IdentityComponent data={props.data} />
        <ProfessionComponent data={props.data} messages={props.messages} />
        <ContactComponent data={props.data} />
        <div style={{left: "0",width: "9cm",height: "100%", position: "absolute", display: "flex"}} id="print-bg-container-front"/>
      </div>
      <div ref={props.backRef}  className="ecard-back static-bg-back" >
        <div className="row-wrapper" >
          <PrintSocialMedia hasSocialMedia={hasSocialMedia} data={props.data} />
          <QRCodeComponent socialMediaExists={hasSocialMedia} websiteLinkExists={hasWebsiteLink} />
        </div>
        {props.data["Web Site"] && <p className='webpage-link component'>{webpageLink}</p>}
        
        <div id="print-bg-container-back" style={{ position: "relative", display: "flex"}} />
      </div>
    </div>
  );
});
