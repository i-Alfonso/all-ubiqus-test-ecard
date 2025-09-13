import React from "react";

import LinkedInIcon from "./images/linkedin-icon.png";
import FacebookIcon from "./images/facebook-icon.png";
import InstagramIcon from "./images/instagram-icon.png";
import TwitterIcon from "./images/twitter-icon.png";
import WhatsappIcon from "./images/whatsapp-icon.png";
import RedditIcon from "./images/reddit-icon.png";
import TiktokIcon from "./images/tiktok-icon.png";
import YelpIcon from "./images/yelp-icon.png";

export function SocialMediaLinksComponent({ data }) {

  const maxSupportedSocialLinks = 5;

  const icons = {
    "Facebook": FacebookIcon,
    "Twitter": TwitterIcon,
    "Instagram": InstagramIcon,
    "LinkedIn": LinkedInIcon,
    "Whatsapp": WhatsappIcon,
    "Reddit": RedditIcon,
    "TikTok": TiktokIcon,
    "Yelp": YelpIcon
  }

  if (!data.socialMediaURLs?.length) return;
  

  function createClickableLinks(){
    let i = -1;
    return(
    data.socialMediaURLs.map(url => {
      i++;
      if(i >= maxSupportedSocialLinks){
        return null;
      }
      return <a 
      aria-label={`${data.socialMediaTypes[i]} page`} 
      id={`sm-${data.socialMediaTypes[i]}`}
      rel="noreferrer"
      href={url}
      target="_blank"
      key={data.socialMediaTypes[i]}
      >
        <img className="social-media-icon" src={icons[data.socialMediaTypes[i]]} alt=""/>
      </a>
    }));
  }

  return (
    
    <div className="social-media-links component" id="social-container">
      {createClickableLinks()}
    </div>

  );

}
