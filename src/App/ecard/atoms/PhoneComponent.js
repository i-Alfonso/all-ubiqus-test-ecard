import React from "react";
import StaticIcon from "./images/static-phone-icon.png";
import MobileIcon from "./images/mobile-phone-icon.png";
import { validateNumberFormat } from "../../../utils";

export function PhoneComponent({ data }) {

  return (
    <div className="phone component">
      {data.phone[0] ? <a
        id="phone1"
        itemProp="telephone"
        className="static phone-data"
        href={`tel:${validateNumberFormat(data.phone[0])}`}>
        <img className="ecard-icon" src={StaticIcon} alt="" />
        {validateNumberFormat(data.phone[0])}
      </a> : <></>}

      {data.phone[1] ? <a
        id="phone2"
        itemProp="telephone"
        className="mobile phone-data"
        href={`tel:${validateNumberFormat(data.phone[1])}`}>
        <img className="ecard-icon" src={MobileIcon} alt="" />
        {validateNumberFormat(data.phone[1])}
      </a> : <></>}

      {data.phone[2] ? <a
        id="phone3"
        itemProp="telephone"
        className="mobile phone-data"
        href={`tel:${validateNumberFormat(data.phone[2])}`}>
        <img className="ecard-icon" src={MobileIcon} alt="" />
        {validateNumberFormat(data.phone[2])}
      </a> : <></>}
    </div>

  );
}
