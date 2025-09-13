import * as React from "react";
import PropTypes from "prop-types";
import {Link} from "react-router-dom";
import UbiqusIcons from "../../../../images/ubiqus-icon.png";
import './footer.scss';

const Footer = ({className}) => {

  return (
      <footer 
      className={`footer ${className}`}
      itemScope
      itemType="https://schema.org/Organization"
      >
        <div className={"footer__wrapper"}>
        <div className="footer__info">
          <img
              alt="ubiqus.me isotype"
              height={28}
              width={28}
              src={UbiqusIcons}
              className={"footer__logo"}
              itemProp="logo"
          />
          <p>© {new Date().getFullYear()} &middot; <span itemProp="legalName">Ubiqus.me</span>. All rights reserved</p>
        </div>

          <nav role="navigation" className={"menu footer__menu"}>
            <ul>
              <li>
                <Link to="/tos" className="footer-link">Terms of service</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
              </li>
            </ul>
          </nav>

      </div>
    </footer>
  )
}

Footer.propTypes = {
  className: PropTypes.string,
}

Footer.defaultProps = {
  className: "",
}

export default Footer
