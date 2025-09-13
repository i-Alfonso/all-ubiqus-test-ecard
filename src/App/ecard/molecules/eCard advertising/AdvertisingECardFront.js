import React from "react";
import { CustomTextComponent } from "../../atoms/CustomTextComponent";

export function AdvertisingECardFront({ data }) {
  return (
    <div className='ecard-front advertising'>
      <CustomTextComponent data={data} />
    </div>
  );
}
