import React from "react";
import { SocialMediaLinksComponent } from '../../atoms/SocialMediaLinksComponent';
import { ContactComponent } from '../ContactComponent/ContactComponent';
import { disableTabbingOnBackElements } from "../../atoms/FlipButton/FlipButton";

export function PersonalECardBack({ data }) {

  let webpageLink;

  if (data["Web Site"]) {
    if (data["Web Site"].includes("https://") || data["Web Site"].includes("http://")) {
      webpageLink = data["Web Site"].split("://").pop();
    }
    else{
      webpageLink = data["Web Site"];
    }
  }


  React.useEffect(() => {
    disableTabbingOnBackElements();
  }, []);

  return (
    <div id="ecard-back" className='ecard-back personal-back' itemScope itemType="https://schema.org/Person">
      <div className='column-wrapper'>
        <SocialMediaLinksComponent data={data} />
        <ContactComponent data={data} />
      </div>
      {data["Web Site"] && <a
        tabIndex={0}
        href={data["Web Site"]}
        target="_blank"
        rel="noreferrer"
        className='webpage-link component'
        id="back-webpage-link">
        {webpageLink}
      </a>}
    </div>
  );
}
