import * as React from "react"
import { useState } from "react";
import PropTypes from "prop-types"

import LogoImg from "../../../../images/ubiqus-logo-negative.svg";
import {Menu} from "../../molecules/Menu/Menu";
import './header.scss';

const Header = ({ siteTitle }) => {
  const [active, setActive] = useState(false);

  return(
    <header 
    className="header"
    itemScope 
    itemType="https://schema.org/Organization"
    >
      <div className="header__wrapper">
 
        <a href="/" className="brand">
          <img className="brand__logo" src={LogoImg} alt={`logo ${siteTitle}`}/>
        </a>

        <Menu className={"main-nav inline-menu"} isDropdown={false}/>
        <button
          id="toggle_menu"
          className={`toggle-menu-btn ${active ? 'close-icon' : 'hamburger-icon'}`}
          aria-label={`${active ? 'close' : 'open'} menu`}
          onClick={() => {
            if (!active) return setActive(true);
            let menu = document.querySelector('.menu-mobile');
            let toggle_btn = document.getElementById('toggle_menu');
            menu.classList.add('before-close');
            toggle_btn.classList.remove('close-icon');
            setTimeout(()=> setActive(false), 300);
        }}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      { active === true && (
      <div className="dropdown-menu menu-mobile">
        <Menu className={"main-nav block-menu"} isDropdown={true}/>
      </div>
      )}
  </header>
  );
   
}

Header.propTypes = {
  siteTitle: PropTypes.string,
}

Header.defaultProps = {
  siteTitle: ``,
}

export default Header
