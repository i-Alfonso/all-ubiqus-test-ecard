import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { NotFound } from './ecard/pages/404/404';
import { EmbedECard } from './ecard/pages/EmbedECard/EmbedECard';
import { Explore } from './ecard/pages/Explore/Explore';
import { Homepage } from './ecard/pages/Homepage/Homepage';
import { Page } from './ecard/pages/Page/Page';
import dataModel from "./App.json";
import "./App.scss";
import Home from "./static-site/pages/Home/Home";
import PrivacyPolicyPage from "./static-site/pages/Privacy/PrivacyPolicy";
import TermsOfServicePage from "./static-site/pages/TOS/TOS";

function App() {
  let translations = dataModel.translations;
  let knownLangs = dataModel.knownLangs;
  
  return (
    <Router>
      <Routes>
        <Route path="/examples" element={<Homepage translations={translations} />} />
        <Route path="/:lang/examples" element={<Homepage translations={translations} hasParams knownLangs={knownLangs} />} />

        <Route path="explore" element={<Explore translations={translations} />} />
        <Route path=":lang/explore" element={<Explore translations={translations} hasParams knownLangs={knownLangs} />} />

        <Route path="404" element={<NotFound staticData={dataModel} translations={translations} />} />
        <Route path=":lang/404" element={<NotFound staticData={dataModel} translations={translations} />} />

        <Route path=":userAlias/:eCardAlias/embed" element={<EmbedECard staticData={dataModel} translations={translations} />} />
        <Route path=":lang/:userAlias/:eCardAlias/embed" element={<EmbedECard staticData={dataModel} translations={translations} hasParams knownLangs={knownLangs} />} />

        <Route path=":userAlias/:eCardAlias" element={<Page staticData={dataModel} translations={translations} />} />
        <Route path=":lang/:userAlias/:eCardAlias" element={<Page staticData={dataModel} translations={translations} hasParams knownLangs={knownLangs} />} />

        <Route path="/" element={<Home translations={translations}/>} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage translations={translations}/>} />
        <Route path="/tos" element={<TermsOfServicePage translations={translations}/>} />

        <Route path="*" element={<Navigate to={"/404"} replace />} />

      </Routes>
    </Router>
  );
}

export default App;
