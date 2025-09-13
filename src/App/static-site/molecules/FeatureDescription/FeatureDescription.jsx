import React from 'react';
import PropTypes from 'prop-types';

import "./feature-description.scss";

export const FeatureDescription = ({description}) => {
  
  return (
    <div 
    className='feature-description' 
    itemScope
    itemType='https://schema.org/Product'
    >

        <p 
        className='description-paragraph'
        itemProp='description'
        >
          {description}
        </p>

    </div>

  );
};

FeatureDescription.propTypes = {
    description: PropTypes.string,
}
