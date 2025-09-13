import React from "react";
import LinkedInIcon from "./images/linkedin-icon.png";
import FacebookIcon from "./images/facebook-icon.png";
import InstagramIcon from "./images/instagram-icon.png";
import TwitterIcon from "./images/twitter-icon.png";
import WhatsappIcon from "./images/whatsapp-icon.png";
import RedditIcon from "./images/reddit-icon.png";
import TiktokIcon from "./images/tiktok-icon.png";
import YelpIcon from "./images/yelp-icon.png";

export function PrintSocialMedia({ data }) {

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

  if (!data.socialMediaUserName?.length) return;
  
  function getUsernameFromURL(url){
    return(url.split("/").pop());
  }


  function createPrintableLinks() {
    return (
      data.socialMediaURLs.map((url, index) => {

        if (index >= maxSupportedSocialLinks) {
          return null;
        }
        return (
          <div key={`print-sm${index}`} className={`${data.socialMediaTypes[index].toLowerCase()} account`}>
            <img className="icon" src={icons[data.socialMediaTypes[index]]} alt={`${data.socialMediaTypes[index]} profile`} />
            <p>{data.socialMediaUserName[index] || getUsernameFromURL(url)}</p>
          </div>
        );
      }));
  }


  return (
    <div className="accounts-wrapper component">
      {createPrintableLinks()}
    </div>
  );
}