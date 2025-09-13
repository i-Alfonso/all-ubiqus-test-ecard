import React from 'react';
import "./EnterpriseECard.scss";
import { EnterpriseECardBack } from '../../molecules/eCard enterprise/EnterpriseECardBack';
import { EnterpriseECardFront } from '../../molecules/eCard enterprise/EnterpriseECardFront';
import { BackgroundBuilder } from '../../molecules/BackgroundBuilder';


export function EnterpriseECard({ data }) {

  return (
    <div className="ecard-main" id='ecard'>
      <BackgroundBuilder backgroundID={"envelope"}/>
      <EnterpriseECardFront data={data}/>
      <EnterpriseECardBack data={data}/>
    </div>
  );
}
