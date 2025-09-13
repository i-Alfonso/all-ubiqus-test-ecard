import React, { useEffect } from "react";
import LangImg from "../../atoms/images/lang-icon.png";
export function Menu({ contentType, menuContents, setContentType, lang, headerMenuActive, divRef}) {

  function updateActiveLanguage() {
    let buttons = document.querySelectorAll(".menu-button");
    buttons.forEach(button => {
      button.classList.remove("active");
      if (button.classList.contains(lang)) {
        button.classList.add("active");
      }
    });
  }

  useEffect(() => {
    updateActiveLanguage();
  });

  return (
    <div ref={divRef} className="dropdown-menu" style={{display: `${headerMenuActive?"flex":"none"}`}}>
      {contentType === "main" && menuContents &&
        <>
          {menuContents.main_menu.map(element => {
            return <a className="menu-element" rel="noreferrer" target={element.attributes.field_open_blank?"_blank":"_self"} key={element.attributes.field_url.title} href={element.attributes.field_url.uri}>
              {element.attributes.field_url.title}</a>
          })}


          <button className="lang-mobile button menu-element" onClick={() => {
            setContentType("lang");
          }}>
            <img className="icon-mobile" src={LangImg} alt="" />
          </button>
        </>
      }
    </div>
  );
}
