import React from "react";
import LocationIcon from "../images/address-icon.png";
import Settings from "./AddressComponent.json";
import { composeAddress } from "../../../../utils";

export function AddressComponent({ data }) {

  function composeMapsURL(data) {

    let adrLine1;
    let adrLine2;

    if (data.ecardAddress.address.address_line1) {
      if (data.ecardAddress.address.address_line1.includes("#")) {
        adrLine1 = data.ecardAddress.address.address_line1.replace("#", "");
      }
      else {
        adrLine1 = data.ecardAddress.address.address_line1;
      }
    }

    if (data.ecardAddress.address.address_line2) {
      if (data.ecardAddress.address.address_line2.includes("#")) {
        adrLine2 = data.ecardAddress.address.address_line2.replace("#", "");
      }
      else {
        adrLine2 = data.ecardAddress.address.address_line2;
      }
    }

    let href = `${Settings.googleMapsURL} ${adrLine1 ? adrLine1 : ""} ${adrLine2 ? adrLine2 : ""} ${data.ecardAddress.address.dependent_locality ? data.ecardAddress.address.dependent_locality : ""} ${data.ecardAddress.address.locality ? data.ecardAddress.address.locality : ""} ${data.ecardAddress.address.postal_code ? data.ecardAddress.address.postal_code : ""}`;
    return href;
  }


  if (!data.ecardAddress.address) return;

  return (
    Settings &&
    <div className="address component">
      <a
        id="back-address"
        itemProp="address"
        className="primary-address"
        rel="noreferrer"
        target="_blank"
        href={composeMapsURL(data)}>
        <img className="ecard-icon" src={LocationIcon} alt="" />
        {composeAddress(data)}
      </a>
    </div>

  );
}
