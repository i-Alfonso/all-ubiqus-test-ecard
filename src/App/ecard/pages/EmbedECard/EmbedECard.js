import React, { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { ECardContainer } from "../../organisms/ECardContainer/ECardContainer";
import { RemoveLoader } from "../../atoms/RemoveLoader";
import { FlipButton } from "../../atoms/FlipButton/FlipButton";
import "./EmbedECard.scss";
import "./ResponsiveEmbedPersonalECard.scss";
import "./ResponsiveEmbedAdvertisingECard.scss";
import "./ResponsiveEmbedEnterpriseECard.scss";
import Settings from "./EmbedECard.json";
import { getECardByAlias} from "../../../../utils";
import {
  FacebookShareButton,
  FacebookIcon,
  TwitterShareButton,
  TwitterIcon,
  LinkedinShareButton,
  LinkedinIcon,
  EmailShareButton,
  EmailIcon,
  WhatsappShareButton, WhatsappIcon,
} from "react-share";
import { QRPopUp } from "../../atoms/QRPopUp/QRPopUp";

export function EmbedECard({ translations, staticData, hasParams, knownLangs }) {

  const[eCardDataObject, setECardDataObject] = useState("");

  const {eCardAlias} = useParams();
  const { userAlias } = useParams();
  const { lang } = useParams();

  React.useEffect(()=>{
    setECardDataObject("");
    getECardByAlias("/"+userAlias+"/"+eCardAlias,lang)
    .then(data => setECardDataObject(data));
  },[lang, userAlias, eCardAlias]);

  let messages = translations[lang || "en"];
  let staticECardData;
  let isLightVersion = false;
  let manualType;

  const [qrWindowActive, setQRWindowActive] = useState(false);

  function validateLanguage(knownLangs, lang) {
    return knownLangs.includes(lang);
  }

  const [shareMenuActive, setShareMenuActive] = useState(false);

  const shareUrl = window.location.href;
  const title = eCardAlias||(staticData&&(staticData.eCardAlias));
  const iconSize = 36;

  let eCardData;

  if(eCardDataObject === ""){
    return;
  }

  if(eCardDataObject === "no-data") {
    eCardData = staticData.userData.find(ecard => {
      return(
        ecard.eCardAlias === eCardAlias &&
        ecard.userAlias === userAlias
      );
    });
  }

  if(document.getElementsByClassName("embedded-light").length > 0){
    isLightVersion = true;
  }

  return (
    (eCardDataObject && eCardDataObject !== "no-data")||eCardData? 
    <>
      {(!hasParams || (validateLanguage(knownLangs, lang))) ?
        <div className="App embed">
          <RemoveLoader />
          {(staticECardData || eCardDataObject) ?
            <div className="ecard-area">
              <ECardContainer disableCTA manualType={manualType} data={(eCardDataObject && eCardDataObject !== "no-data"?eCardDataObject:null)||eCardData} messages={messages} />
              <div className={`share-container ${isLightVersion?"light":"dark"}`} style={{ display: shareMenuActive ? 'flex' : 'none' }}>
                  <FacebookShareButton url={shareUrl} quote={title} className="facebook social-network-button"
                  >
                    <FacebookIcon size={iconSize} round />
                  </FacebookShareButton>

                  <TwitterShareButton url={shareUrl} title={title} className="twitter social-network-button"
                  >
                    <TwitterIcon size={iconSize} round />
                  </TwitterShareButton>

                  <LinkedinShareButton url={shareUrl} className="linkedin social-network-button">
                    <LinkedinIcon size={iconSize} round />
                  </LinkedinShareButton>

                  <EmailShareButton url={shareUrl} subject={title} body="" className="email social-network-button"
                  >
                    <EmailIcon size={36} round />
                  </EmailShareButton>

                  <WhatsappShareButton url={shareUrl} title={title} separator=":: " className="whatsapp social-network-button"
                  >
                    <WhatsappIcon size={36} round />
                  </WhatsappShareButton>

                  <button className="qr button" onClick={() => { setQRWindowActive(true) }} />
                

                <QRPopUp qrWindowActive={qrWindowActive} setQRWindowActive={setQRWindowActive}/>

              </div>
              <div className="embed-buttons-wrapper">
                <a href={Settings.homepageLink} rel="noreferrer" target="_blank">
                  <button className={`homepage-button ${isLightVersion ? "light" : ""}`} />
                </a>

                <FlipButton isLightVersion={isLightVersion} />

                <button className={`share-button ${shareMenuActive ? "active" : ""} ${isLightVersion ? "light" : ""}`} onClick={() => {
                  setShareMenuActive(!shareMenuActive);
                }} />

              </div>
            </div> :
            <Navigate to={"/404"} replace />}
        </div> :
        <Navigate to={"/404"} replace />}
    </>:<Navigate to={"/404"} replace />
  );

}
