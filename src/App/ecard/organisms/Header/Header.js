import React, { useState } from "react";
import MenuImg from "../../atoms/images/menu-icon.png";
import CloseMenuImg from "../../atoms/images/close-menu-icon.png";
import { Menu } from "../../molecules/Menu/Menu";
import { Link, useParams } from "react-router-dom";
import "./Header.scss";
import { getECardLanguage, getHeaderContents, useOnClickOutside } from "../../../../utils";

export function Header({messages, lang}) {

  const ref = React.useRef();
  const buttonRef = React.useRef();

  const {userAlias} = useParams();
  const {eCardAlias} = useParams();

  const [headerMenuActive, setHeaderMenuActive] = useState(false);
  const [language, setLanguage] = useState("en");
  const [contentType, setContentType] = useState("main");
  const [content, setContent] = useState("");

  useOnClickOutside([ref, buttonRef], () => setHeaderMenuActive(false) );

  React.useEffect(()=>{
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
    <div className="header" id="header" itemScope itemType="https://schema.org/Service">
      <Link to={(lang && lang !== "en")?`/${lang}`:"/"}>
        <img className="ubiqus-logo" src={content.brand_block.src} alt={content.brand_block.alt} itemProp="logo"/>
      </Link>

      <div className="menu-wrapper">

        <button ref={buttonRef} aria-label={`${headerMenuActive&&contentType === "main"?"Close":"Open"} main menu`} className="menu button" onClick={()=>{
          if(headerMenuActive === false || contentType === "lang"){
            setContentType("main");
            document.getElementById("html").classList.add("no-scroll");
            setHeaderMenuActive(true);
            return;
          }
          
          document.getElementById("html").classList.remove("no-scroll");
          return setHeaderMenuActive(false);    
          }}>
          <img className="icon" src={!headerMenuActive?MenuImg:CloseMenuImg} alt="" />
          <img className="icon-mobile" src={!headerMenuActive?MenuImg:CloseMenuImg} alt="" />
        </button>
        {<Menu 
        menuContents={content} 
        contentType={contentType} 
        messages={messages} 
        setContentType={setContentType} 
        lang={lang?lang:"en"}
        divRef={ref} 
        headerMenuActive={headerMenuActive}
        />}
      </div>
    </div>
  );
}
