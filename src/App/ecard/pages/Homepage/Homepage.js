import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import "../../../App.scss";
import { RemoveLoader } from "../../atoms/RemoveLoader";
import { Footer } from "../../organisms/Footer/Footer";
import { Header } from "../../organisms/Header/Header";

export function Homepage({ translations, knownLangs, hasParams }) {

  const { lang } = useParams();
  let messages = translations[lang||"en"];

  document.title = "Ubiqus.me"

  function validateLanguage(knownLangs, lang){
    return knownLangs.includes(lang);
  }

  return (
    (!hasParams||(validateLanguage(knownLangs, lang)))?
    <div className="App">
      <RemoveLoader />
      <Header messages={messages} lang={lang || "en"} />
      <div className="content" style={{ height: "auto",margin:"auto", marginBottom: "0", display: "flex", flexDirection: "column", alignItems: "center" }}>

        <Link to={"/lememele/reforma"}>Personal ECard Example 1</Link>
        <Link to={"/maricruz/tutoring"} style={{ marginTop: "10px"}}>Personal Ecard Example 2</Link>
        <Link to={"/lememele/reformaSpanish"} style={{ marginTop: "10px"}}>Personal Ecard Example 3</Link>

      </div>
      <Footer messages={messages} lang={lang || "en"} />
    </div>:
    <Navigate to={"/404"} replace/>
  );

}
