import React from "react";
import { AdvertisingECardFront } from "./eCard advertising/AdvertisingECardFront";
import { EnterpriseECardFront } from "./eCard enterprise/EnterpriseECardFront";
import { PersonalECardFront } from "./eCard personal/PersonalECardFront";

export function ECardThumbnail({ data, messages }) {

  function returnECardFront(data, messages) {
    switch (data ? data.eCardType : "personal") {
      default:
        return <PersonalECardFront data={data} messages={messages} />

      case "enterprise":
        return <EnterpriseECardFront data={data} notInteractable/>

      case "advertising":
        return <AdvertisingECardFront data={data} />
    }
  }
  return (
    <div className="ecard-thumbnail">
      {returnECardFront(data, messages)}
    </div>
  );
}