import React from 'react';

import "./PersonalECard.scss";
import { PersonalECardBack } from '../../molecules/eCard personal/PersonalECardBack';
import { PersonalECardFront } from '../../molecules/eCard personal/PersonalECardFront';
import { BackgroundBuilder } from '../../molecules/BackgroundBuilder';

export function PersonalECard({ data, messages }) {
  
  let element = document.querySelector("meta[name='keywords']");

  if(data.eCardTags){
    if (element) {
      element.setAttribute("content", data.eCardTags);
    } else {
      element = `<meta name="keywords" content="${data.eCardTags}" />`;
      document.head.insertAdjacentHTML("beforeend", element);
    }

  }



  return (
    <div className="ecard-main" id='ecard'>
      <BackgroundBuilder backgroundID={data.backgroundID || "default"} backgroundAttributes={data.backgroundAttributes || null}/>
      <PersonalECardFront data={data} messages={messages}/>
      <PersonalECardBack data={data}/>
    </div>
  );

}
