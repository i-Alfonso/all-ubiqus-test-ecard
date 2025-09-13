import React from "react";
import Settings from "../../../App.json";
import { Header } from "../../organisms/Header/Header";
import { Footer } from "../../organisms/Footer/Footer";
import "./404.scss";
import { RemoveLoader } from "../../atoms/RemoveLoader";
import { Link, useParams } from "react-router-dom";
import SaveToECardHolderIcon from "../../atoms/images/save-on-holder.svg";
import CreateECardIcon from "../../atoms/images/add-card.svg";
import { SidebarButtonsComponent } from "../../organisms/SidebarButtonsComponent/SidebarButtonsComponent";

export function NotFound({data, translations}) {

  const {lang} = useParams();
  let messages = translations[lang||"en"];

  return (
    <div className="App not-found">
      <RemoveLoader />
      <Header messages={messages} lang={lang || "en"} />
      <div className="content">
        <div className="sidebar-wrapper">
          <SidebarButtonsComponent data={data} messages={messages} lang={lang || "en"} />
        </div>

        <section className="section top">
          <p className="message">{messages.page404.headline || "Ooops... page not found"}</p>
          <h1>404</h1>
          <div className="notch"></div>
        </section>
        <section className="section bottom">
          <div className="row-wrapper">
            <Link to={`${lang?"/"+lang:""}/explore`}><button><img src={SaveToECardHolderIcon} alt="" />{messages.page404.explore || "Explore more eCards"}</button></Link>
            <a href={Settings.loginURL}><button><img src={CreateECardIcon} alt="" />{messages.page404.create || "Create an eCard"}</button></a>
          </div>

        </section>
      </div>
      <Footer messages={messages} lang={lang || "en"} />
    </div>
  );

}
