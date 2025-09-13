import React from "react";
import { AdvertisingECardPrint } from "./AdvertisingECard/AdvertisingECardPrint";
import { EnterpriseECardPrint } from "./EnterpriseECard/EnterpriseECardPrint";
import { PersonalECardPrint } from "./PersonalECard/PersonalECardPrint";

export const GetPrintableECard = ((props) => {

  const data = props.data;
  const frontRef = props.frontRef;
  const backRef = props.backRef;
  const messages = props.messages;

  function returnPrintableECard(data, messages) {
    switch (props.data ? props.data.eCardType : "personal") {
      default:
        return <PersonalECardPrint backRef={backRef} frontRef={frontRef} messages={messages} data={data}/>

      case "enterprise":
        return <EnterpriseECardPrint messages={messages} data={data}/>

      case "advertising":
        return <AdvertisingECardPrint messages={messages} data={data}/>
    }
  }

  return (
    returnPrintableECard(data, messages)
  );

});
