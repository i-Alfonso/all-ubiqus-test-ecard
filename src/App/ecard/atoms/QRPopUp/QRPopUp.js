import { QRCodeCanvas } from "qrcode.react";
import UbiqusLogo from "../images/ubiqus-icon-svg.svg";
import React from "react";
import "./QRPopUp.scss";

export function QRPopUp({qrWindowActive, setQRWindowActive, QRIMG}) {

  const [url, setUrl] = React.useState();

  React.useEffect(() => {
    setUrl(window.location.href);
  }, [])

  if (!url) return;

  let imageSettings = {
    src: QRIMG || UbiqusLogo,
    excavate: true,
    height: 40,
    width: 40
  }

  return (
    qrWindowActive&&
    <div className="pop-up-component">
      <div className="pop-up-window-qr">
        <button className="pop-up-window-close" onClick={()=>{setQRWindowActive(false)}}/>
        <div className="qr-container">
          <QRCodeCanvas level="H" value={url} imageSettings={imageSettings} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
      <div className="overlay">

      </div>
    </div>

  );
}