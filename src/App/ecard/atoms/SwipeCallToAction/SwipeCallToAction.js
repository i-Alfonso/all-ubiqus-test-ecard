import React from "react";
import "./SwipeCallToAction.scss";
import HandIcon from "../images/hand-icon.svg";
import TrailIcon from "../images/trail-icon.svg";
import { getECardLanguage } from "../../../../utils";
import Translations from "./SwipeCallToAction.json";
import { useParams } from "react-router-dom";

export function SwipeCallToAction() {

  const [messages, setMessages] = React.useState("");
  const { eCardAlias } = useParams();
  const { userAlias } = useParams();

  React.useEffect(() => {
    getECardLanguage("/" + userAlias + "/" + eCardAlias)
      .then(data => setMessages(Translations[data]));
  });

  return (
    <div className="swipe-cta" id="remove-on-swipe">
      <img className="hand-icon" src={HandIcon} alt="" />
      <img className="trail-icon" src={TrailIcon} alt="" />
      <span className="swipe-label">{messages.swipeCta}</span>
    </div>
  );
}
