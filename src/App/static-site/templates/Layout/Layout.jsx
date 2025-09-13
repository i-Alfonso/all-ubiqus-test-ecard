import * as React from "react"
import PropTypes from "prop-types"

import Header from "../../organisms/Header/Header";
import "./layout.scss"
import Footer from "../../organisms/Footer/Footer";
import {useParams} from "react-router-dom";

const Layout = ({ children, translations }) => {
  const { lang } = useParams();
  let messages = translations[lang || "en"];

  React.useEffect(()=>{
    const loader = document.getElementById('___loader');
    if (loader) loader.parentNode.removeChild(loader)
  },[])

  return (
    <>
      <Header messages={messages} lang={lang || "en"} />
      <div
        style={{
          margin: `0 auto`,
        }}
      >
        <main>{children}</main>
      </div>
      <Footer/>
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
