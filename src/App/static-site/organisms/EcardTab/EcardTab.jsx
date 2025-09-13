import React from "react";
import { useState } from "react";
import {FormattedMessage, useIntl} from "react-intl";
import { Button } from "../../atoms/Button/Button";
import { FeatureDescription } from "../../molecules/FeatureDescription/FeatureDescription";
import PersonalEcardIcon from "../../../../images/personal-ecard.png";
import EnterpriseEcardIcon from "../../../../images/enterprise-ecard.png";
import AdvertisingEcardIcon from "../../../../images/advertising-ecard.png";
import "./ecard-tab.scss";
import { FeatureListing } from "../../molecules/FeatureListing/FeatureListing";


export const EcardTab = () => {
  const intl = useIntl();
  const [contentId, setContentId] = useState("personal")

  const updateTab = (e, type) => {
    let tabs = document.querySelectorAll(".tab-button");
    let eframes = document.querySelectorAll(".embedded-ecard");
    [ ...tabs, ...eframes].forEach(tab => tab.classList.remove("active"))
    // Adding active class to tab button
    e.currentTarget.classList.add("active")
    document.getElementById(`e-${type}`).classList.add('active')
    setContentId(type)

  }

    return(
        <>
        <div
        itemScope
        itemType="https://schema.org/Product"
        className="tab-container"
        >
            <div className="tab-wrapper">
                <Button
                  id="personal"
                  className="tab-button personal active"
                  buttonType="icon"
                  label={intl.formatMessage({ id:"personal", defaultMessage:"Personal"})}
                  itemProp="offers"
                  imageURL={PersonalEcardIcon}
                  onClick= {(event) => updateTab(event, "personal")}
                />
                <Button
                  id="enterprise"
                  className="tab-button enterprise"
                  buttonType="icon"
                  label={intl.formatMessage({ id:"enterprise", defaultMessage:"Enterprise"})}
                  itemProp="offers"
                  imageURL={EnterpriseEcardIcon}
                  onClick={(event) => updateTab(event, "enterprise")}
                />
                <Button
                  id="advertising"
                  className="tab-button advertising"
                  buttonType="icon"
                  label={intl.formatMessage({ id:"advertising", defaultMessage:"Advertising"})}
                  itemProp="offers"
                  imageURL={AdvertisingEcardIcon}
                  onClick={(event) => updateTab(event, "advertising")}
                />
            </div>
            <div className="ecard-wrapper"
                 style={{
                   border: "none",
                   backgroundColor: "transparent",
                   display: "flex",
                   flexDirection: "column",
                   alignItems: "center",
                 }}
            >
              <iframe
                  src={`https://dev.ecard.ubiqus.me/angela/MyPersonalECard/embed`}
                  className="personal embedded-ecard show embedded-dark active"
                  id={"e-personal"}
                  title="eCard example"
                  width={"100%"}
                  height={"100%"}
              ></iframe>
              <iframe
                  src={`https://dev.ecard.ubiqus.me/lememele/reformaspanish/embed`}
                  className="enterprise embedded-ecard embedded-light"
                  id={"e-enterprise"}
                  title="eCard example"
                  width="100%"
                  height="100%"
              ></iframe>
              <iframe
                  src={`https://dev.ecard.ubiqus.me/maricruz/tutoring/embed`}
                  className="advertising embedded-ecard embedded-light"
                  id={"e-advertising"}
                  title="eCard example"
                  width="100%"
                  height="100%"
              ></iframe>
            </div>
        </div>
        <FeatureDescription description={ intl.formatMessage({id: `${contentId}-description`, defaultMessage:""})}/>
          <FeatureListing elements={JSON.parse(intl.formatMessage({id: "personal-description-listing", defaultMessage:""}))}/>
        </>
    );
}
