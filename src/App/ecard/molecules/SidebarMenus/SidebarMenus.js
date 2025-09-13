import React from "react";
import Translations from "./SidebarMenus.json";
import Settings from "../../../App.json";
import SaveToDeviceIcon from "../../atoms/images/save-on.svg";
import EditECardIcon from "../../atoms/images/edit-card.svg";
import SaveToECardHolderIcon from "../../atoms/images/save-on-holder.svg";
import DownloadImageIcon from "../../atoms/images/download-image.svg";
import CreateEcardIcon from "../../atoms/images/add-card.svg";
import PrintIcon from "../../atoms/images/print.svg";
import PagesIcon from "../../atoms/images/pages.svg";
import ShopIcon from "../../atoms/images/store.svg";
import ECommerceIcon from "../../atoms/images/label.svg";
import PollsIcon from "../../atoms/images/poll.svg";
import AdIcon from "../../atoms/images/ads.svg";
import AppointmentsIcon from "../../atoms/images/calendar.svg";
import CouponIcon from "../../atoms/images/coupons.svg";
import StatsIcon from "../../atoms/images/stats.svg";
import { useState } from "react";
import "./SidebarMenus.scss";
import "./SidebarMenusFeaturesMenu.scss";
import "./SidebarMenusShareMenu.scss";
import "./SidebarMenusAddonsMenu.scss";
import "../../atoms/PopUpComponentCommons.scss";
import {
  FacebookShareButton,
  FacebookIcon,
  TwitterShareButton,
  TwitterIcon,
  LinkedinShareButton,
  LinkedinIcon,
  EmailShareButton,
  EmailIcon,
  WhatsappShareButton, WhatsappIcon,
} from "react-share";
import { EmbedPopUp } from "../../atoms/EmbedPopUp/EmbedPopUp";
import { QRPopUp } from "../../atoms/QRPopUp/QRPopUp";
import { getECardLanguage } from "../../../../utils";
import { useParams } from "react-router-dom";
import { VCardBuilder } from "../../atoms/VCardBuilder";
import { SaveAsImagePopUp } from "../../organisms/SaveAsImagePopUp/SaveAsImagePopUp";

export function SidebarMenus({ data, ...props }) {

  const { eCardAlias } = useParams();
  const { userAlias } = useParams();

  const setShareMenuActive = props.setShareMenuActive;
  const shareMenuActive = props.shareMenuActive;
  const setFeaturesMenuActive = props.setFeaturesMenuActive;
  const featuresMenuActive = props.featuresMenuActive;
  const setAddonsMenuActive = props.setAddonsMenuActive;
  const addonsMenuActive = props.addonsMenuActive;
  const setMainMenuActive = props.setMainMenuActive;
  const removeActiveStateAll = props.removeActiveStateAll;
  const setUnselectedStateAll = props.setUnselectedStateAll;
  const removeUnselectedStateAll = props.removeUnselectedStateAll;
  const setLanguageMenuActive = props.setLanguageMenuActive;

  const [messages, setMessages] = React.useState("");

  React.useEffect(() => {
    getECardLanguage("/" + userAlias + "/" + eCardAlias)
      .then(data => setMessages(Translations[data]));
  });

  const shareUrl = window.location.href;
  const title = data.eCardAlias;
  const iconSize = 32;

  const [embedWindowActive, setEmbedWindowActive] = useState(false);
  const [qrWindowActive, setQRWindowActive] = useState(false);
  const [saveImageWindowActive, setSaveImageWindowActive] = useState(false);

  const frontRef = props.frontRef;
  const backRef = props.backRef;

  if (messages === "") {
    return;
  }

  return (
    <>
      <div className="sidebar-buttons-wrapper">
        <button ref={props.featuresMenuButtonRef} aria-label={`${featuresMenuActive ? "Close" : "Open"} features menu`} className="features sidebar-button" onClick={(e) => {
          if (!featuresMenuActive) {
            setShareMenuActive(false);
            setAddonsMenuActive(false);
            setMainMenuActive(false);
            setLanguageMenuActive(false);
          }
          setFeaturesMenuActive(!featuresMenuActive);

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

        <button ref={props.shareMenuButtonRef} aria-label={`${shareMenuActive ? "Close" : "Open"} share menu`} className="share sidebar-button" onClick={(e) => {
          if (!shareMenuActive) {
            setFeaturesMenuActive(false);
            setAddonsMenuActive(false);
            setMainMenuActive(false);
            setLanguageMenuActive(false)
          }
          setShareMenuActive(!shareMenuActive);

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

        <button style={{ display: "none" }} aria-label={`${addonsMenuActive ? "Close" : "Open"} addons menu`} className="addons sidebar-button" onClick={(e) => {
          if (!addonsMenuActive) {
            setShareMenuActive(false);
            setFeaturesMenuActive(false);
            setMainMenuActive(false);
            setLanguageMenuActive(false)
          }
          setAddonsMenuActive(!addonsMenuActive);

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

        <div ref={props.shareMenuRef} className="share-container" style={{ display: shareMenuActive ? 'flex' : 'none' }}>
          <div className="buttons-wrapper share-container-wrapper">
            <FacebookShareButton hashtag={data.eCardTags&&`#${data.eCardTags}`} aria-label="Share on Facebook" url={shareUrl} quote={title} className="facebook social-network-button"
            >
              <FacebookIcon size={iconSize} round />
            </FacebookShareButton>

            <TwitterShareButton hashtags={[data.eCardTags&&data.eCardTags]} aria-label="Share on Twitter" url={shareUrl} title={title} className="twitter social-network-button"
            >
              <TwitterIcon size={iconSize} round />
            </TwitterShareButton>

            <LinkedinShareButton aria-label="Share on LinkedIn" url={shareUrl} className="linkedin social-network-button">
              <LinkedinIcon size={iconSize} round />
            </LinkedinShareButton>

            <EmailShareButton aria-label="Share via email" url={shareUrl} subject={title} body="body" className="email social-network-button"
            >
              <EmailIcon size={32} round />
            </EmailShareButton>

            <WhatsappShareButton aria-label="Share via Whatsapp" url={shareUrl} title={title} separator=":: " className="whatsapp social-network-button"
            >
              <WhatsappIcon size={32} round />
            </WhatsappShareButton>

            <button aria-label="Share via QR code" className="qr button" onClick={() => { setQRWindowActive(true) }} />

            <button aria-label="Embed" className="embed button" onClick={() => { setEmbedWindowActive(true) }} />
          </div>

          <div className="ad-container" style={{ display: "none" }}></div>
        </div>

        <div ref={props.featuresMenuRef} className="features-menu" style={{ display: featuresMenuActive ? 'flex' : 'none' }}>
          <div className="buttons-wrapper">
            <button className="save-contact button" onClick={() => {
              VCardBuilder(data, true);
            }}>
              <div className="icon-wrapper">
                <img src={SaveToDeviceIcon} alt="" />
              </div>
              {messages.sidebar.features.saveContact || "Save contact to device"}
            </button>

            <button className="save-to-ecard-holder button" style={{ display: "none" }}>
              <div className="icon-wrapper">
                <img src={SaveToECardHolderIcon} alt="" />
              </div>
              {messages.sidebar.features.saveToECardHolder || "Save to eCard holder"}
            </button>

            <button className="print button" onClick={() => window.print()}>
              <div className="icon-wrapper">
                <img src={PrintIcon} alt="" />
              </div>
              {messages.sidebar.features.print || "Print eCard"}
            </button>

            <button onClick={() => setSaveImageWindowActive(true)} className="download button" style={{ display: frontRef.current ? "flex" : "none" }}>
              <div className="icon-wrapper bottom-row-landscape">
                <img src={DownloadImageIcon} alt="" />
              </div>
              {messages.sidebar.features.downloadImage || "Download as image"}
            </button>

            <button className="edit button" style={{ display: "none" }}>
              <div className="icon-wrapper bottom-row-portrait">
                <img src={EditECardIcon} alt="" />
              </div>
              {messages.sidebar.features.edit || "Edit eCard"}
            </button>

            <a className="create-ecard menu-link" href={Settings.loginURL}>
              <button className="create button">
                <div className="icon-wrapper bottom-row-portrait">
                  <img src={CreateEcardIcon} alt="" />
                </div>
                {messages.sidebar.features.create || "Create eCard"}
              </button>
            </a>

          </div>
          <div className="ad-container" style={{ display: "none" }}>

          </div>
        </div>

        <div className="addons-menu" style={{ display: addonsMenuActive ? "flex" : "none" }}>
          <div className="addons-menu-wrapper">
            <button className="pages button">
              <div className="icon-wrapper">
                <img className="button-icon" src={PagesIcon} alt="" />
              </div>
            </button>

            <button className="store button">
              <div className="icon-wrapper">
                <img className="button-icon" src={ShopIcon} alt="" />
              </div>
            </button>

            <button className="ecommerce button">
              <div className="icon-wrapper landscape-bottom-row">
                <img className="button-icon" src={ECommerceIcon} alt="" />
              </div>
            </button>

            <button className="polls button">
              <div className="icon-wrapper">
                <img className="button-icon" src={PollsIcon} alt="" />
              </div>
            </button>

            <button className="ads button">
              <div className="icon-wrapper">
                <img className="button-icon" src={AdIcon} alt="" />
              </div>
            </button>

            <button className="appointments button">
              <div className="icon-wrapper landscape-bottom-row">
                <img className="button-icon" src={AppointmentsIcon} alt="" />
              </div>
            </button>

            <button className="coupons button">
              <div className="icon-wrapper portrait-bottom-row">
                <img className="button-icon" src={CouponIcon} alt="" />
              </div>
            </button>

            <button className="stats button">
              <div className="icon-wrapper portrait-bottom-row">
                <img className="button-icon" src={StatsIcon} alt="" />
              </div>
            </button>

            <button className="add-button" />
          </div>
          <div className="ad-container" style={{ display: "none" }}>

          </div>
        </div>

        <EmbedPopUp data={data} messages={messages} embedWindowActive={embedWindowActive} setEmbedWindowActive={setEmbedWindowActive} />
        <QRPopUp qrWindowActive={qrWindowActive} setQRWindowActive={setQRWindowActive} />
        <SaveAsImagePopUp backRef={backRef} frontRef={frontRef} data={data} messages={messages} saveImageWindowActive={saveImageWindowActive} setSaveImageWindowActive={setSaveImageWindowActive}/>
      </div>
    </>
  );
}
