import React from "react";
import "./Footer.scss";
import { getECardLanguage, getFooterContents } from "../../../../utils";
import { useParams } from "react-router-dom";

export function Footer() {

  const {userAlias} = useParams();
  const {eCardAlias} = useParams();

  const [language, setLanguage] = React.useState("en");
  const [content, setContent] = React.useState("");

  React.useEffect(()=>{
    getECardLanguage("/"+userAlias+"/"+eCardAlias)
    .then(data => setLanguage(data));

    getFooterContents(language)
    .then(data => setContent(data));
  }, [language, userAlias, eCardAlias]);

  if(content === ""){
    return;
  }

  if(content && content !== "")
  return (
    <div className="footer">
      <div className="footer-wrapper">
        <span className="copyright text">
          {content.legal_notice || "Ubiqus.me. All rights reserved."}
        </span>

        <span className="separator text">|</span>

        {content.legal_menu.map(element => {
          return <a key={element.attributes.field_url.title} className="footer-link text" rel="noreferrer" target={element.attributes.field_open_blank?"_blank":"_self"} href={element.attributes.field_url.uri}>
            {element.attributes.field_url.title}</a>
        })}
      </div>
      <div className="footer-ad-wrapper" style={{display:"none"}}>

      </div>
    </div>
  );
}
