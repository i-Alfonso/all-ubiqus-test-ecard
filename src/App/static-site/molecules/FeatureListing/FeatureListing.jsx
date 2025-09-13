import React from 'react';
import PropTypes from 'prop-types';

export const FeatureListing = ({elements}) => {

  return (

    <ul className="features-listing">
        {elements.map((element, index) => (
            <li key={index}>{element}</li>
        ))}       
    </ul>

  );
};

FeatureListing.propTypes = {
    elements: PropTypes.array,
}

