import React from "react";
import { ECard } from "../../templates/ECard/ECard";
import { Header } from "../../organisms/Header/Header";
import { Footer } from "../../organisms/Footer/Footer";
import { FlipButton } from "../../atoms/FlipButton/FlipButton";
import { RemoveLoader } from "../../atoms/RemoveLoader";
import "./Page.scss";
import "./ResponsivePersonalECard.scss";
import "./ResponsiveEnterpriseECard.scss";
import "./ResponsiveAdvertisingECard.scss";
import { Navigate, useParams } from "react-router-dom";

export function Page({ translations, hasParams, staticData, knownLangs }) {

  const { lang } = useParams();
  let messages = translations[lang || "en"];



  function validateLanguage(knownLangs, lang) {
    return knownLangs.includes(lang);
  }

  return (
    (!hasParams || (validateLanguage(knownLangs, lang))) ?
      <div className="App ecard-page">
        <RemoveLoader />
        <Header messages={messages} lang={lang || "en"} />
        <ECard staticData={staticData} messages={messages} lang={lang || "en"} />
        <FlipButton />
        <Footer/>
      </div> :
      <Navigate to={"/404"} replace />
  );
}
