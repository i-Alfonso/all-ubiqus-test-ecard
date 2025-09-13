import React from "react";
import { PersonalECard } from '../PersonalECard/PersonalECard';
import { EnterpriseECard } from '../EnterpriseECard/EnterpriseECard';
import { AdvertisingECard } from '../AdvertisingECard/AdvertisingECard';
import "./ECardContainer.scss";
import screenfull from "screenfull";
import { FlipOnSwipe } from "../../atoms/FlipFunctionality";
import { composeAddress, validateNumberFormat } from "../../../../utils";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { SwipeCallToAction } from "../../atoms/SwipeCallToAction/SwipeCallToAction";

export function ECardContainer({disableCTA ,data, messages, manualType }) {

  const [hasMounted, setHasMounted] = React.useState(false);

  React.useEffect(() => {
    const flipButton = document.getElementById("flip-button");
    if (flipButton) {
      flipButton.classList.remove("loading");
    }

    setHasMounted(true);

    return () => {
      setHasMounted(false);
    }
  }, [])

  React.useEffect(() => {
    if (data.eCardTags) {

      let element = document.querySelector("meta[name='keywords']");

      if (element) {
        element.setAttribute("content", data.eCardTags);
      } else {
        element = `<meta name="keywords" content="${data.eCardTags}" />`;
        document.head.insertAdjacentHTML("beforeend", element);
      }
    }
  }, [data.eCardTags])

  function createMetaDescription() {
    return `${data.profession?.professionJobTitle} ${data.profession.professionJobTitle && (data.ecardAddress.address || data.phone.length) ? "-" : ""} ${data.phone.length ? "Contact: " + validateNumberFormat(data.phone[0]) : ""} ${data.ecardAddress.address ? "Address: " + composeAddress(data, true) : ""}`
  }


  function fullscreen() {
    if (
      ((window.innerWidth < 921 && window.innerWidth > window.innerHeight) ||
        (window.innerWidth < 540)) && !screenfull.isFullscreen) {
      screenfull.request();
    }
  }

  if (screenfull.isEnabled) {
    screenfull.on('change', () => {
      document.getElementById('sidebar').classList.toggle("fullscreen-sidebar");
    });
  }

  function returnECard(eCardType, messages) {

    switch (eCardType ? eCardType : "personal") {
      default:
        return <PersonalECard data={data} messages={messages} />

      case "enterprise":
        return <EnterpriseECard data={data} />

      case "advertising":
        return <AdvertisingECard data={data} />
    }

  }

  return (
    <HelmetProvider>
      <Helmet>
        <meta property="og:title" content={`${data.identity.first_name} ${data.identity.last_name || data.identity.surname}`} />
        <title>{data.identity.first_name + " " + (data.identity.surname || data.identity.last_name || "") + " | eCard Ubiqus.me"}</title>
        <meta property="og:url" content={window.location.href} />
        <meta property="og:description" content={createMetaDescription()} />
      </Helmet>
      <div className="ecard-container" id="container" onClick={() => fullscreen()}>
        {returnECard(manualType || data.eCardType, messages)}
        <FlipOnSwipe containerMounted={hasMounted} />
        {!disableCTA&&<SwipeCallToAction messages={messages}/>}
      </div>
    </HelmetProvider>

  );

}
