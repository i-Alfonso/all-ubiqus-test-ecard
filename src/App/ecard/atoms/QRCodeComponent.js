import React from "react";
import { QRCodeSVG } from "qrcode.react";
import UbiqusLogo from "./images/ubiqus-icon-svg.svg";

export function QRCodeComponent({socialMediaExists, websiteLinkExists}){

    const [url, setURL] = React.useState();

    React.useEffect(()=>{
        setURL(window.location.href);
    },[])

    let imageSettings = {
        src: UbiqusLogo,
        excavate: true,
        height: 40,
        width: 40
      }

    if(!url) return;

    return(
        <div className={`qr-code component ${socialMediaExists?"":"center"} ${websiteLinkExists?"":"qr-only"}`}>
            <QRCodeSVG level="H" imageSettings={imageSettings}  value={url} style={{width: "100%", height:"100%"}}/>
        </div>
        
    );
}
