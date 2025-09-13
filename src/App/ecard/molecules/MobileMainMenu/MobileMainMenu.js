import React, { useEffect } from "react";
import "./MobileMainMenu.scss";
import Settings from "./MobileMainMenu.json";
import { Link, useParams } from "react-router-dom";
import FBIcon from "../../atoms/images/fb-icon-green-svg.svg";
import TwitterIcon from "../../atoms/images/twitter-icon-green-svg.svg";
import LinkedInIcon from "../../atoms/images/linkedin-icon-green-svg.svg";
import IGIcon from "../../atoms/images/ig-icon-green-svg.svg";
import { getECardLanguage, getHeaderContents, translateCurrentPathTo } from "../../../../utils";
import AboutUs from "../../atoms/images/dots.svg";
import ContactUs from "../../atoms/images/envelope.svg";
import Explore from "../../atoms/images/compass.svg";
import User from "../../atoms/images/user.svg";
import Privacy from "../../atoms/images/privacy.svg";
import Terms from "../../atoms/images/terms.svg";
import LangEn from "../../atoms/images/lang-en.svg";
import LangEs from "../../atoms/images/lang-es.svg";

export function MobileMainMenu({ lang, messages, ...props }) {

  const setAddonsMenuActive = props.setAddonsMenuActive;
  const mainMenuActive = props.mainMenuActive;
  const setShareMenuActive = props.setShareMenuActive;
  const setMainMenuActive = props.setMainMenuActive;
  const removeActiveStateAll = props.removeActiveStateAll;
  const setFeaturesMenuActive = props.setFeaturesMenuActive;
  const setUnselectedStateAll = props.setUnselectedStateAll;
  const removeUnselectedStateAll = props.removeUnselectedStateAll;
  const setLanguageMenuActive = props.setLanguageMenuActive;
  const languageMenuActive = props.languageMenuActive;

  const {userAlias} = useParams();
  const {eCardAlias} = useParams();

  const [language, setLanguage] = React.useState("en");
  const [content, setContent] = React.useState("");

  const icons = [AboutUs, Privacy, Terms, ContactUs, Explore, User];
  let menuElementIndex = -1;

  const numberOfPortraitRowElements = 3;
  const numberOfLandscapeColumnElements = 3;

  useEffect(() => {
    getECardLanguage("/"+userAlias+"/"+eCardAlias)
    .then(data => setLanguage(data));

    getHeaderContents("medium", language)
    .then(data => setContent(data));
  }, [eCardAlias, userAlias, language]);

  if(content === ""){
    return;
  }

  if(content && content !== "")
  return (
    <div className="menu-buttons-wrapper">
      <a aria-label="Ubiqus.me homepage" href={Settings[language].ubiqusHomepageURL} rel="noreferrer" target="_blank" style={{ zIndex: "2" }}>
        <button className="ubiqus-logo sidebar-button" tabIndex={-1}/>
      </a>

      <button ref={props.mobileMainMenuButtonRef} aria-label={`${mainMenuActive?"Close":"Open"} main menu`} className="main-menu sidebar-button" onClick={(e) => {
        //Check if main menu is about to be opened, if so, close any other menus
        if (!mainMenuActive) {
          setAddonsMenuActive(false);
          setFeaturesMenuActive(false);
          setShareMenuActive(false);
          setLanguageMenuActive(false);
        }
        setMainMenuActive(!mainMenuActive);

        //Is menu already open? Then close it and remove specific styles
        if (e.currentTarget.classList.contains("open")) {
          e.currentTarget.classList.remove("open");
          removeUnselectedStateAll();
          return;
        }

        //Set all other buttons as unselected and unactive, only highlight this one
        removeActiveStateAll();
        setUnselectedStateAll();

        e.currentTarget.classList.add("open");
        e.currentTarget.classList.remove("unselected");
      }} />

      <div ref={props.mobileMainMenuRef} className="main-menu-container" style={{ display: mainMenuActive ? "flex" : "none" }}>
        <div className="menu-buttons-wrapper">
          {content.main_menu.map(element => {
            let isLastRowPortrait = false;
            let isLastRowLandscape = false;
            menuElementIndex++;
            if(((content.main_menu.length - 1)- menuElementIndex) < numberOfPortraitRowElements){
              isLastRowPortrait = true;
            }

            if((menuElementIndex + 1) % numberOfLandscapeColumnElements === 0){
              isLastRowLandscape = true;
            }
            let el = <a className="main-menu-button" rel="noreferrer" target={element.attributes.field_open_blank?"_blank":"_self"} key={element.attributes.field_url.title} href={element.attributes.field_url.uri}>
            <div className={`icon-wrapper ${isLastRowPortrait?"bottom-row-portrait":""} ${isLastRowLandscape?"bottom-row-landscape":""}`}>
              <img alt="" src={icons[menuElementIndex]}/>
            </div>
            {element.attributes.field_url.title}
          </a>;
            return el; 
          })}
        </div>

        <div className="social-networks-wrapper">
          <a aria-label="Ubiqus.me Facebook page" className="ubiqus-me-facebook" rel="noreferrer" target="_blank" href="https://www.facebook.com/ubiqus.me1">
            <img src={FBIcon} alt=""/>
          </a>
          <a aria-label="Ubiqus.me Twitter profile" className="ubiqus-me-twitter" rel="noreferrer" target="_blank" href="https://twitter.com/ubiqusme">
            <img src={TwitterIcon} alt=""/>
          </a>
          <a aria-label="Ubiqus.me LinkedIn page" className="ubiqus-me-linkedin" rel="noreferrer" target="_blank" href="https://www.linkedin.com/company/ubiqus-me/">
            <img src={LinkedInIcon} alt=""/>
          </a>
          <a aria-label="Ubiqus.me Instagram profile" className="ubiqus-me-instagram" rel="noreferrer" target="_blank" href="https://www.instagram.com/ubiqus.me/">
            <img src={IGIcon} alt=""/>
          </a>
        </div>
      </div>

      <button aria-label={`${languageMenuActive?"Close":"Open"} language menu`} className="language-menu sidebar-button" style={{ marginBottom: "0", display: "none" }} onClick={(e) => {
        if (!languageMenuActive) {
          setAddonsMenuActive(false);
          setFeaturesMenuActive(false);
          setShareMenuActive(false);
          setMainMenuActive(false);
        }
        setLanguageMenuActive(!languageMenuActive);

        if (e.currentTarget.classList.contains("open")) {
          e.currentTarget.classList.remove("open");
          removeUnselectedStateAll();
          return;
        }

        removeActiveStateAll();
        setUnselectedStateAll();

        e.currentTarget.classList.add("open");
        e.currentTarget.classList.remove("unselected");
      }} />
      <div className="language-menu-container" style={{ display: languageMenuActive ? "flex" : "none" }}>
        <Link className="language-link" to={translateCurrentPathTo("en")} onClick={() => {
          setLanguageMenuActive(false);
          removeActiveStateAll();
          removeUnselectedStateAll();
          
        }}>
          <button className="language-button en">
            <img src={LangEn} alt="" />English
          </button>
        </Link>

        <Link className="language-link bottom-link" to={translateCurrentPathTo("es")} onClick={() => {
          setLanguageMenuActive(false);
          removeActiveStateAll();
          removeUnselectedStateAll();
        }}>
          <button className="language-button es">
            <img src={LangEs} alt="" />Español
          </button>
        </Link>

      </div>
    </div>
  );
}
