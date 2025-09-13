import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import "./EmbedPopUp.scss";

export function EmbedPopUp({ data, embedWindowActive, setEmbedWindowActive, messages }) {

  useEffect(() => {
    setCopyLabel(messages.sidebar.embed.copy || "Copy");
  }, [messages])

  const { userAlias } = useParams();
  const { eCardAlias } = useParams();

  const [buttonTheme, setButtonTheme] = React.useState("light");
  const [copyLabel, setCopyLabel] = React.useState(messages.sidebar.embed.copy || "Copy");
  let noEmbedCode;
  let embedCode;
  let rootLocation;

  function generateIframe(userAlias, eCardAlias, eCardType, buttonTheme) {

    if (!userAlias || !eCardAlias || !eCardType || !buttonTheme) {
      noEmbedCode = true;
      return (`${messages.sidebar.embed.iframeError || "Oops..."} ${!userAlias&&"user Alias missing..."}
      ${!eCardAlias&&"eCard Alias missing..."} ${!eCardType ? messages.sidebar.embed.iframeTypeMissing || "eCard type missing..." : ""} ${!buttonTheme ? messages.sidebar.embed.iframeButtonThemeMissing || "No button theme found..." : ""}`)
    }

    rootLocation = window.location.host;
    noEmbedCode = false;
    return (
      `<iframe src="https://${rootLocation}/${userAlias}/${eCardAlias}/embed"
        class="${eCardType} embedded-${buttonTheme}"
        title="${document.title}" width="100%" height="100%"></iframe>`
    );
  }

  embedCode = generateIframe(userAlias, eCardAlias, data.eCardType, buttonTheme);

  return (
    embedWindowActive &&
    <div className="pop-up-component">
      <div className="pop-up-window">
        <p className="embed-ecard-label">{messages.sidebar.embed.embedECard || "Embed eCard"}</p>
        <button className="pop-up-window-close" onClick={() => { setEmbedWindowActive(false) }} />
        <p className="buttons-theme-label">{messages.sidebar.embed.buttonsTheme || "Buttons theme:"}</p>
        <div className="buttons-theme-wrapper">
          <label>{messages.sidebar.embed.lightTheme || "Light"}</label>
          <input type={"radio"} name="button-theme" defaultChecked onClick={() => { setButtonTheme("light") }} />


          <label>{messages.sidebar.embed.darkTheme || "Dark"}</label>
          <input type={"radio"} name="button-theme" onClick={() => { setButtonTheme("dark") }} />
        </div>
        <p className="copy-paste-prompt">
          {messages.sidebar.embed.copyPastePrompt || "Copy the following code and paste on a web file to display the card"}
        </p>

        <div className="embed-code">
          {embedCode}
        </div>

        <button className={`copy-to-clipboard`} style={{ display: `${noEmbedCode ? "none" : "block"}` }} onClick={() => {
          navigator.clipboard.writeText(embedCode);
          setCopyLabel(messages.sidebar.embed.copiedToClipboard || "Copied to clipboard!");
          setTimeout(() => setCopyLabel(messages.sidebar.embed.copy || "Copy"), 2000);
        }}>{copyLabel}</button>

      </div>

      <div className="overlay">

      </div>
    </div>

  );
}