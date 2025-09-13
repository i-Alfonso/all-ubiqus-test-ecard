import React from "react";
import "./SaveAsImagePopUp.scss"
import { toPng } from "html-to-image";

export function SaveAsImagePopUp({ backRef, frontRef, saveImageWindowActive, setSaveImageWindowActive, messages }) {

  const [backImgSrc, setBackImgSrc] = React.useState("");
  const [frontImgSrc, setFrontImgSrc] = React.useState("");

  React.useEffect(() => {

    if (backRef) {
      toPng(backRef.current)
        .then(img => {
          setBackImgSrc(img)
        })
    }

    if (frontRef) {
      toPng(frontRef.current)
        .then(img => {
          setFrontImgSrc(img)
          
        })
    }

  }, [frontRef, backRef])

  async function onDownloadAsImageButtonClick(eCardSide) {

    if (eCardSide === "front") {
      if (!frontRef.current) {
        return;
      }

      await toPng(frontRef.current)
        .then(function (image) {
          let link = document.createElement("a")
          link.href = image;
          link.download = document.title + " - Front.png"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        })
        .catch((error) => {
          console.log(error);
        })
    }

    if (eCardSide === "back") {
      if (!backRef.current) {
        return;
      }

      await toPng(backRef.current)
      .then(function (image) {
        let link = document.createElement("a")
        link.href = image;
        link.download = document.title + " - Back.png"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
      .catch((error) => {
        console.log(error);
      })
    }

  }

  return (
    <div className="pop-up-component" style={{ display: saveImageWindowActive ? "block" : "none" }}>
      <div className="pop-up-window-save-image">
        {messages && <p className="save-image-label">{messages.sidebar.saveAsImage.label}</p>}
        <button className="pop-up-window-close" onClick={() => setSaveImageWindowActive(false)} />
        {/*(backImgSrc === "" || frontImgSrc === "") ? <div className="loading-label label-fr">{messages.sidebar.saveAsImage.loading}</div>
          : */<div className="content-wrapper">
            <div className="image-wrapper" id="front-wrapper">
              <img className="image" alt="ecard" src={frontImgSrc} />
              <button className="download-image" onClick={() => onDownloadAsImageButtonClick("front")} />

            </div>

            {<div className="image-wrapper" id="back-wrapper">
              <img className="image" alt="ecard" src={backImgSrc} />
              <button className="download-image" onClick={() => onDownloadAsImageButtonClick("back")} />
            </div>}
          </div>}


      </div>
      <div className="overlay">

      </div>

    </div>
  );
}