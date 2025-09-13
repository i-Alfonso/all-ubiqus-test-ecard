import React from 'react';
import { FormattedMessage } from 'react-intl';
import PropTypes from "prop-types";

import './heading.scss'

export const Heading = ({h1LocalizationId, paragraphLocalizationId}) => {

  return (
      <div className='heading'>
          <h1 className='header-text'>
            <FormattedMessage
                id={`${h1LocalizationId}`}
                defaultMessage="Your digital <span>presence</span> online!"
                values={{
                  span: (...chunks) => (
                      <span
                          className="span-word"
                      >
                {chunks}
              </span>
                  ),
                }}
            />
          </h1>
        {
          paragraphLocalizationId && (
            <p className='paragraph-text'>
              <FormattedMessage
                  id={`${paragraphLocalizationId}`}
                  defaultMessage=""
              />
            </p>
          )
        }
      </div>
  );
};

Heading.propTypes = {
  h1LocalizationId: PropTypes.string,

  paragraphLocalizationId: PropTypes.string,
}
