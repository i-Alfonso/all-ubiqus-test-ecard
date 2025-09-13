import React from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage, useIntl } from 'react-intl';

import { Button } from '../../atoms/Button/Button';
import "./cta.scss";

export const CallToAction = ({ctaLocalizationId, paragraphLocalizationId,}) => {

    const intl = useIntl();

    return (
    <>
        <Button label={intl.formatMessage({id:`${ctaLocalizationId}`, defaultMessage: "Get a free account now!"})} buttonType="cta">

        </Button>
        {paragraphLocalizationId?(
        <p className="cta-paragraph"><FormattedMessage
            id={paragraphLocalizationId}
            defaultMessage={"Questions? <a>Sign Up</a> or contact us"}
            values={{
            a: (...chunks) => (
                <a
                href="/signin"
                className="cta-paragraph-link"
                >
                 {chunks}
                </a>
            )
        }}
        /></p>):(<></>)}
    </>
    );
};

CallToAction.propTypes = {
    ctaLocalizationId: PropTypes.string,
    paragraphLocalizationId: PropTypes.string,
}
