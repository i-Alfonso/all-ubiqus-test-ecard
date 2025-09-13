import * as React from "react";
import Layout from "../../templates/Layout/Layout";
import Section from "../../organisms/Section/Section";
import {Heading} from "../../molecules/Heading/Heading";
import { FormattedMessage } from "react-intl";
import "./privacy-policy.scss";

const PrivacyPolicyPage = ({translations}) =>{

  return(
      <Layout translations={translations}>
        <Section
            title='Ubiqus.me Privacy Policy'
            bgColor="black"
            className='privacy-policy-heading'
        >
          <Heading h1LocalizationId={"privacy-policy-heading"}/>
        </Section>

        <Section title='Privacy policy' className='policy-1'>
          <h2 className="policy-h2"><FormattedMessage id="privacy-policy-1" defaultMessage={"Privacy policy first section"}/></h2>
          <p className="policy-p"><FormattedMessage id="privacy-policy-1-p" defaultMessage={"Privacy policy first section description"}/></p>
        </Section>

        <Section title='Privacy policy' className='policy-2' bgColor="rgb(80, 170, 23)">
          <h2 className="policy-h2"><FormattedMessage id="privacy-policy-2" defaultMessage={"Privacy policy second section"}/></h2>
          <p className="policy-p"><FormattedMessage id="privacy-policy-2-p" defaultMessage={"Privacy policy second section description"}/></p>
        </Section>

        <Section title='Privacy policy' className='policy-3'>
          <h2 className="policy-h2"><FormattedMessage id="privacy-policy-3" defaultMessage={"Privacy policy third section"}/></h2>
          <p className="policy-p"><FormattedMessage id="privacy-policy-3-p" defaultMessage={"Privacy policy third section description"}/></p>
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


export default PrivacyPolicyPage;
