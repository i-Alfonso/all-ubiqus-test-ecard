import React from "react";
import "./FlipButton.scss";

export function FlipButton({ isLightVersion }) {

  function switchSides() {
    !document.getElementById("container").classList.contains("no-flip") ?
      document.getElementById("container").classList.toggle("flipped") :
      document.getElementById("container").classList.toggle("alternate");

    document.getElementById("background")?.classList.toggle("flipped-bg");

    if (document.getElementById("background").classList.contains("flipped-bg")) {
      enableTabbingOnBackElements();
    }
    else {
      disableTabbingOnBackElements();
    }


  }

  return (
    <button aria-label="Flip card" className={`flip-button loading ${isLightVersion ? "light" : ""}`} id="flip-button" onClick={() => { switchSides(); }} />
  );
}

function enableTabbingOnBackElements(){
  if (document.getElementById("back-webpage-link")) {
    document.getElementById("back-webpage-link").tabIndex = 0;
  }
  if (document.getElementById("phone1")) {
    document.getElementById("phone1").tabIndex = 0;
  }
  if (document.getElementById("phone2")) {
    document.getElementById("phone2").tabIndex = 0;
  }
  if (document.getElementById("sm-Facebook")) {
    document.getElementById("sm-Facebook").tabIndex = 0;
  }
  if (document.getElementById("sm-Twitter")) {
    document.getElementById("sm-Twitter").tabIndex = 0;
  }
  if (document.getElementById("sm-Whatsapp")) {
    document.getElementById("sm-Whatsapp").tabIndex = 0;
  }
  if (document.getElementById("sm-Instagram")) {
    document.getElementById("sm-Instagram").tabIndex = 0;
  }
  if (document.getElementById("sm-Linkedin")) {
    document.getElementById("sm-Linkedin").tabIndex = 0;
  }
  if (document.getElementById("sm-Reddit")) {
    document.getElementById("sm-Reddit").tabIndex = 0;
  }
  if (document.getElementById("sm-Yelp")) {
    document.getElementById("sm-Yelp").tabIndex = 0;
  }
  if (document.getElementById("sm-Tiktok")) {
    document.getElementById("sm-Tiktok").tabIndex = 0;
  }
  if (document.getElementById("back-email")) {
    document.getElementById("back-email").tabIndex = 0;
  }
  if (document.getElementById("back-address")) {
    document.getElementById("back-address").tabIndex = 0;
  }
}

export function disableTabbingOnBackElements(){
  if (document.getElementById("back-webpage-link")) {
    document.getElementById("back-webpage-link").tabIndex = -1;
  }
  if (document.getElementById("phone1")) {
    document.getElementById("phone1").tabIndex = -1;
  }
  if (document.getElementById("phone2")) {
    document.getElementById("phone2").tabIndex = -1;
  }
  if (document.getElementById("sm-facebook")) {
    document.getElementById("sm-facebook").tabIndex = -1;
  }
  if (document.getElementById("sm-twitter")) {
    document.getElementById("sm-twitter").tabIndex = -1;
  }
  if (document.getElementById("sm-whatsapp")) {
    document.getElementById("sm-whatsapp").tabIndex = -1;
  }
  if (document.getElementById("sm-instagram")) {
    document.getElementById("sm-instagram").tabIndex = -1;
  }
  if (document.getElementById("sm-linkedin")) {
    document.getElementById("sm-linkedin").tabIndex = -1;
  }
  if (document.getElementById("back-email")) {
    document.getElementById("back-email").tabIndex = -1;
  }
  if (document.getElementById("back-address")) {
    document.getElementById("back-address").tabIndex = -1;
  }
}