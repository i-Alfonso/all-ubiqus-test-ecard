import * as React from "react";
import PropTypes from "prop-types";
import './section.scss';

const Section = ({children, title, notchPosition, notchBg, bgColor = '#fff', className}) => {
  return(
      <section className={`section section-${className} ${notchPosition ? `notch--${notchPosition.split('-')[0]}`: 'standard'}`} role="contentinfo" aria-label={title} style={{background: bgColor}}>
        <div className='section__wrapper' style={{
          maxWidth: `var(--size-content)`,
        }}>
          {children}
        </div>
        {
          (notchPosition && notchBg) &&
              <div className={`section__notch ${notchPosition && `position-${notchPosition}`}`} style={{background: notchBg }}></div>
        }
      </section>
  )
}

Section.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  notchPosition: PropTypes.string,
  notchBg: PropTypes.string,
  bgColor: PropTypes.string,
  className: PropTypes.string.isRequired
}

Section.defaultProps = {
  bgColor:"",
}

export default Section;
