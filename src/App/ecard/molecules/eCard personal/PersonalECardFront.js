import React from "react";
import { IdentityComponent } from "../../atoms/IdentityComponent";
import { ProfessionComponent } from "../../atoms/ProfessionComponent";

export function PersonalECardFront({ data, messages }) {
  return (
    <div id="ecard-front" className='ecard-front personal' itemScope itemType="https://schema.org/Person">
      <IdentityComponent data={data} />
      <ProfessionComponent data={data} messages={messages} />
    </div>
  );
}
