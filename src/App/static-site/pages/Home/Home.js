import * as React from "react";
import Layout from "../../templates/Layout/Layout";
import Section from "../../organisms/Section/Section";
import {Heading} from "../../molecules/Heading/Heading";
import {EcardTab} from "../../organisms/EcardTab/EcardTab";
import {CallToAction} from "../../molecules/CallToAction/CallToAction";
import {ContactForm} from "../../organisms/ContactForm/ContactForm";
//import ReactGA from "react-ga4";

const Home = ({translations}) =>{

  //const TRACKING_ID = "G-972BBG9LV9";
  //ReactGA.initialize(TRACKING_ID);

  return(
      <Layout translations={translations}>
        <Section title='Digital card options'
                 bgColor={'linear-gradient(177deg, rgb(0, 0, 0) 50.1%, rgb(80, 170, 23) 50.3%)'}
                 notchPosition='bottom-right'
                 notchBg={'#fff'}
                 className='top-content'
        >
          <Heading h1LocalizationId={"punchline"} paragraphLocalizationId={"heading-paragraph"}/>
          <EcardTab/>
        </Section>
        <Section title='Get a free account!' className='cta-paragraph'>
          <CallToAction ctaLocalizationId="call-to-action" paragraphLocalizationId="cta-paragraph"/>
        </Section>
        <Section title={'Contact Us'} className='contact-form'>
          <ContactForm/>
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


export default Home
