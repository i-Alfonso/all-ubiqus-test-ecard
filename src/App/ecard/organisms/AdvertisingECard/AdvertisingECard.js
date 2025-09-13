import React from 'react';
import "./AdvertisingECard.scss";
import { AdvertisingECardBack } from '../../molecules/eCard advertising/AdvertisingECardBack';
import { AdvertisingECardFront } from '../../molecules/eCard advertising/AdvertisingECardFront';

export function AdvertisingECard({ data }) {

  return (
    <div className="ecard-main" id='ecard'>
      <AdvertisingECardFront data={data}/>
      <AdvertisingECardBack data={data}/>
    </div>
  );
}
