import * as React from "react";

import Layout from "../../templates/Layout/Layout";
import Section from "../../organisms/Section/Section";
import {Heading} from "../../molecules/Heading/Heading";
import { FormattedMessage } from "react-intl";
import "./tos.scss";

const TermsOfServicePage = ({translations}) =>{

  return(
      <Layout translations={translations}>
        <Section
            title='Ubiqus.me Terms of service'
            bgColor="black"
            className='privacy-policy-heading'
        >
          <Heading h1LocalizationId={"terms-of-service-heading"}/>
        </Section>

        <Section title='Terms of service' className='tos-1'>
          <h2 className="tos-h2"><FormattedMessage id="tos-1" defaultMessage={"Terms of service first section"}/></h2>
          <p className="tos-p"><FormattedMessage id="tos-1-p" defaultMessage={"Terms of service first section description"}/></p>
        </Section>

        <Section title='Terms of service' className='tos-2'>
          <h2 className="tos-h2"><FormattedMessage id="tos-2" defaultMessage={"Terms of service second section"}/></h2>
          <p className="tos-p"><FormattedMessage id="tos-2-p" defaultMessage={"Terms of service second section description"}/></p>
        </Section>

        <Section title='Terms of service' className='tos-3'>
          <h2 className="tos-h2"><FormattedMessage id="tos-3" defaultMessage={"Terms of service third section"}/></h2>
          <p className="tos-p"><FormattedMessage id="tos-3-p" defaultMessage={"Terms of service third section description"}/></p>
        </Section>

      </Layout>
    );
}

export function Head(){
  return(
    <>
      <title>Ubiqus.me</title>
      <meta name="description" content="Your digital presence online!" />
    </>
  );
}


export default TermsOfServicePage;
