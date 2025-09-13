import React from "react";
import { Header } from "../../organisms/Header/Header";
import { Footer } from "../../organisms/Footer/Footer";
import { RemoveLoader } from "../../atoms/RemoveLoader";
import "./Explore.scss";
import { ECardThumbnail } from "../../molecules/ECardThumbnail";
import { Link, Navigate, useParams } from "react-router-dom";
import ExploreDataModel from "./ExploreData.json";

export function Explore({translations, hasParams, knownLangs}) {

  const {lang} = useParams();
  let messages = translations[lang||"en"];

  const cardsToRender = 9;

  const [next, setNext] = React.useState(cardsToRender);

  const loadMoreCards = () => {
    setNext(next + cardsToRender);
  }

  return (
    (!hasParams||(hasParams && knownLangs.includes(lang)))?
    <div className="App explore">
      <RemoveLoader />
      <Header messages={messages} lang={lang || "en"} />
      <div className="page-content">
        <div className="search-bar-wrapper">
          <input className="search-bar" type="text" placeholder={messages.explore.search || "Search..."}></input>
          <button className="search-button"></button>
        </div>

        <div className="ecards-container" id="container">
          {ExploreDataModel?.slice(0, next)?.map((data, key) => (
            <Link to={`/${data.userAlias}/${data.eCardAlias}`} key={key} target="_blank">
              <ECardThumbnail data={data} messages={messages} />
            </Link>
          ))}
        </div>

        <div className="load-more-wrapper">
          {next < ExploreDataModel.length &&
            <button className="load-more-button" onClick={loadMoreCards}>{messages.explore.loadMore || "Load More"} </button>}
        </div>
      </div>
      <Footer messages={messages} lang={lang || "en"} />
    </div>:
    <Navigate to={"/explore"} replace/>
  )
}
