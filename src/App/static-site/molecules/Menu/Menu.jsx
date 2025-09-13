import React from 'react';
import { useState } from 'react';
import PropTypes from 'prop-types';
import {Link} from "react-router-dom";
import { Button } from '../../atoms/Button/Button';
import LangIcon from "../../../../images/lang-icon.png";
import FBLogo from "../../../../images/facebook-logo.png";
import IGLogo from "../../../../images/instagram-logo.png";
import INLogo from "../../../../images/linkedin-logo.png";
import TWLogo from "../../../../images/twitter-logo.png";
import './menu.scss';
import LangSwitcher from "../../../i18n/LangSwitcher";
import {FormattedMessage} from "react-intl";

export const Menu = ({className, isDropdown}) => {

  const [active, setActive] = useState(false);

  function closeLangMenu() {
    setActive(false)
  }

  return (
      <nav 
      role="navigation" 
      className={`menu ${className}`} 
      itemScope 
      itemType="https://schema.org/Organization"
      >
        <ul>
          {active === false ? (
            <>
              <li>
                <Link to='/about' className='menu-link'>
                  <FormattedMessage
                      id={"about-us"}
                      defaultMessage={"About us"}
                  />
                </Link>
              </li>
              <li>
                <Link to="/contact" itemProp='contactPoint'>
                  <FormattedMessage
                      id={"contact"}
                      defaultMessage={"Contact"}
                  />
                </Link>
              </li>
              <li>
                <Link to="/signin">
                  <FormattedMessage
                      id={"sign-in/sign-up"}
                      defaultMessage={"Sign In/Sign Up"}
                  />
                </Link>
              </li>
              <li className='sm-icon-wrapper'>
                <Link to="/" aria-label='Ubiqus.me Facebook page'>
                  <img className='sm logo' src={FBLogo} alt="follow us on facebook"/>
                </Link>
                <Link to="/" aria-label='Ubiqus.me Twitter profile'>
                  <img className='sm logo' src={TWLogo} alt="follow us on twitter"/>
                </Link>
                <Link to="/" aria-label='Ubiqus.me Linkedin profile'>
                  <img className='sm logo' src={INLogo} alt="follow us on linkedin"/>
                </Link>
                <Link to="/" aria-label='Ubiqus.me Instagram page'>
                  <img className='sm logo' src={IGLogo}  alt="follow us on instagram"/>
                </Link>
              </li>
            </>
          ) : (
              <LangSwitcher callback={closeLangMenu}/>
            )
          }
          <li className={'language-control'}>
            <Button
              id={"lang-button"}
              buttonType={"icon"}
              imageURL={LangIcon}
              imgId={"lang-button-img"}
              imgAlt={"Switch language icon"}
              onClick={() => setActive(!active)}
            />
          </li>
      </ul>
    </nav>
  );
};

Menu.propTypes = {
  className: PropTypes.string,
  isDropdown: PropTypes.bool,
};

Menu.defaultProps = {
  isDropdown: false,
};
