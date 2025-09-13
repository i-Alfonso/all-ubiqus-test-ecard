import React from 'react';
import PropTypes from 'prop-types';

import './button.scss';

export const Button = ({id, className, imgId, imgAlt, backgroundColor, buttonType, label, onClick, imageURL, type}) => {
  
  return (
    <button
      type={type}
      className={[`${className}`, `button--${buttonType}`].join(' ')}
      style={backgroundColor && { backgroundColor }}
      onClick={onClick}
      id={id}
    >

      {buttonType==='icon'?(
        <img className={imgId} src={imageURL} alt={imgAlt}/>
      ):(<></>)}
      {label}

    </button>
  );
};

Button.propTypes = {

  backgroundColor: PropTypes.string,
  
  buttonType: PropTypes.oneOf(['primary', 'light', 'dark', 'icon', 'cta',]),

  label: PropTypes.string,

  onClick: PropTypes.func,

  id: PropTypes.string,
  
  imageURL: PropTypes.string,
};

Button.defaultProps = {
  backgroundColor: null,
  buttonType: 'primary',
  type: "button",
  onClick: undefined,
  imageURL: "../../images/default-img.jpg",
  id: "button",
  imgId: "img",
  imgAlt:" ",
};
