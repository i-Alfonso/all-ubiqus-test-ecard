import Settings from "./utils.json";
import { client } from "./index";
import { useEffect } from "react";

export function useOnClickOutside(refArray, handler) {
  //refArray contains all elements that shouldn't count as "clicking outside", usually just the menu
  //container and button to open/close it. Can be useful to add more if dealing with multiple menus in
  //a single component

  useEffect(() => {
    const listener = (e) => {


      if (!refArray) {
        return;
      }

      for (let i = 0; i < refArray.length; i++) {
        if (refArray[i].current.contains(e.target)) {
          return;
        }
      }
      
      handler(e);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    }
  }, [refArray, handler]);
}

export function updatePageTitle(ecardType, data) {

  let title = null;

  if (data) {
    if (data.identity) {
      title = data.identity.first_name + " " +
        (data.identity.surname || data.identity.last_name || "") + " | eCard Ubiqus.me";
    }

  }

  switch (ecardType) {
    default:
      document.title = title || "eCard Ubiqus.me";
      break;
  }


}

export function translateCurrentPathTo(langID) {

  let path = window.location.pathname;
  let translatedPath;

  Settings.knownLangs.forEach(knownLang => {
    //If we're not in a root(english) path i.e. /es/explore
    if (path.includes(`/${knownLang}/`) || path.endsWith(`/${knownLang}`)) {
      if (langID === "en") {
        path === `/${knownLang}` ?
          translatedPath = "/" :
          translatedPath = path.slice(3);
        return;
      }

      translatedPath = (`/${langID}${path.slice(3)}`);
      return;
    }

    //If we are in a root path
    if (langID === "en") {
      translatedPath = path;
      return;
    }

    translatedPath = (`/${langID}${path}`);
    return;
  });
  return translatedPath;
}

export async function requestBearerToken() {

  let obj;
  let expectedExpirationTime;
  const currentTime = new Date();

  var headers = new Headers();
  headers.append("Authorization", "")
  headers.append("Content-Type", "application/x-www-form-urlencoded");

  var urlencoded = new URLSearchParams();
  urlencoded.append("grant_type", process.env.REACT_APP_GRANT_TYPE);
  urlencoded.append("client_id", process.env.REACT_APP_CLIENT_ID);
  urlencoded.append("client_secret", process.env.REACT_APP_CLIENT_SECRET);
  urlencoded.append("username", process.env.REACT_APP_USERNAME);
  urlencoded.append("password", process.env.REACT_APP_PASSWORD);

  var requestOptions = {
    method: 'POST',
    headers: headers,
    body: urlencoded,
    redirect: 'follow',
  };

  const res = await fetch(process.env.REACT_APP_FETCH_URL, requestOptions);

  obj = await res.json();

  expectedExpirationTime = (obj.expires_in * 1000) + currentTime.getTime();

  localStorage.setItem("ubiqusAccessToken", "Bearer " + obj.access_token);
  //To determine if token expired, save current time + expiration time and on
  //request read it from storage and compare it with local time to avoid
  //making unnecessary requests to server
  localStorage.setItem("tokenExpirationTime", expectedExpirationTime);
  localStorage.setItem("ubiqusRefreshToken", obj.refresh_token);
  console.log("Renewed token, will expire in: " + obj.expires_in + " seconds");
  client.refetchQueries({ include: "active" })
}

export async function validateToken() {

  var headers = new Headers();
  headers.append("Authorization", localStorage.ubiqusAccessToken);
  headers.append("Content-Type", "application/json");

  var graphql = JSON.stringify({
    query: `query MyQuery {  
      nodeEcardPersonals(first: 1) {
        nodes {
          title
          ecardAlias 
          id
        }
      }
    }`,
    variables: {}
  })

  var requestOptions = {
    method: "POST",
    headers: headers,
    body: graphql,
    redirect: 'follow'

  }

  fetch(process.env.REACT_APP_API_URL, requestOptions)
    .then(response => {
      if (response.status === 401 || response.status === 403)
        requestBearerToken();
      else {
        console.log("This token is valid");
      }
    })
}

export function hexToRgb(hex) {
  let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

//----------ECard Data functions---------------//

export async function getECardByAlias(eCardAlias) {

  let apiURL;

  if (window.location.href.includes(".dev")) {
    apiURL = process.env.REACT_APP_DEV_JSONAPI_URL;
  }
  else {
    apiURL = process.env.REACT_APP_PROD_JSONAPI_URL;
  }

  let eCardData = null;

  let myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  let requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(`
  ${apiURL || Settings.jsonAPIURL}/ecards?
  filter[field_ecard_alias]=${eCardAlias}`, requestOptions
  );

  let eCardGeneralData = await res.json();

  if (!eCardGeneralData.data) {
    //Error in the response
    return null;
  }

  if (eCardGeneralData.data.length === 0) {
    //Correct response, but no results
    return "no-data";
  }

  let eCardType = eCardGeneralData.data[0].attributes.field_ecard_type;
  let dataHref = setHttps(eCardGeneralData.data[0].relationships.field_components.links.related.href);
  let tagsHref = setHttps(eCardGeneralData.data[0].relationships.field_tags.links.related.href);
  let backgroundHref = setHttps(eCardGeneralData.data[0].relationships.field_ecard_background.links.related.href);

  eCardData = await getDataFrom(dataHref, eCardType);

  let backgroundID = eCardGeneralData.data[0].relationships.field_ecard_background.data.type.split("_");
  backgroundID = backgroundID[1];
  eCardData.backgroundID = backgroundID;

  eCardData.eCardTags = await getTagData(tagsHref);
  eCardData.backgroundAttributes = await getBackgroundData(backgroundHref);

  return eCardData;

}



async function getDataFrom(url, eCardType) {

  let data;

  switch (eCardType) {
    default:
      data = await getPersonalDataFields(url);
      break;

    case "enterprise":
      console.log("enterprise ecard");
      break;

    case "advertising":
      console.log("advertising ecard");
  }


  return data;
}

async function getPersonalDataFields(url) {
  let dataObj = Settings.eCardDataArchetypes.personalECardDataArchetype;

  const addressFields = [
    "country_code",
    "address_line1",
    "address_line2",
    "administrative_area",
    "dependent_locality",
    "locality",
    "postal_code"
  ];

  const identityFields = [
    "first_name",
    "middle_name",
    "last_name",
    "surname",
    "prefix",
    "suffix"
  ];

  const linkTypes = [
    "Facebook",
    "Twitter",
    "Whatsapp",
    "Instagram",
    "LinkedIn",
    "TikTok",
    "Reddit",
    "Yelp"
  ];

  let myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  let requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(url, requestOptions);
  const resData = await res.json();

  if (!resData.data) {
    console.log("No data");
    return null;
  }

  const addressData = resData.data.find(paragraph => {
    return (
      paragraph.type === "paragraph--address"
    );
  });

  if (addressData) {
    for (let i = 0; i < addressFields.length; i++) {
      if(dataObj.ecardAddress.address){
        dataObj.ecardAddress.address[addressFields[i]] = addressData.attributes.field_address[addressFields[i]];
      }
    }
  }
  else {
    //If no address data, empty all fields to avoid showing stale data
    for (let i = 0; i < addressFields.length; i++) {
      dataObj.ecardAddress.address = null;
    }
  }

  const identityData = resData.data.find(paragraph => {
    return (
      paragraph.type === "paragraph--identity"
    );
  })

  if (identityData) {
    for (let i = 0; i < identityFields.length; i++) {
      dataObj.identity[identityFields[i]] = identityData.attributes["field_" + identityFields[i]];
    }
  } else {
    //If no identity data, empty all fields to avoid showing stale data
    for (let i = 0; i < identityFields.length; i++) {
      dataObj.identity[identityFields[i]] = null;
    }
  }

  const emailData = resData.data.find(paragraph => {
    return (
      paragraph.type === "paragraph--email"
    );
  });

  if (emailData) {
    dataObj.ecardEmail.email = emailData.attributes.field_email;
  } else {
    //If no email data, empty field to avoid showing stale data
    dataObj.ecardEmail.email = null;
  }

  const phoneData = resData.data.filter(paragraph => paragraph.type === "paragraph--phone");

  dataObj.phone = [];

  if (phoneData.length > 0) {
    for (let i = 0; i < phoneData.length; i++) {
      dataObj.phone.push(phoneData[i].attributes.field_telephone);
    }
  }



  const linkDataObj = resData.data.filter(paragraph => paragraph.type === "paragraph--social_links");

  if (linkDataObj.length > 0) {

    let linkDataHrefs = []

    linkDataObj.map(obj => {
      return linkDataHrefs.push(setHttps(obj.relationships.field_links.links.related.href));
    })

    let linkData = [];

    for (let i = 0; i < linkDataHrefs.length; i++) {
      let jsonObj;
      let generalData = await fetch(linkDataHrefs[i], requestOptions)
      jsonObj = await generalData.json();

      linkData.push(jsonObj.data);
    }

    let socialLinksArray = [];
    let socialUsernamesArray = [];
    let socialMediaTypeArray = [];

    for (let x = 0; x < linkTypes.length; x++) {
      //Empty link array first if anything is written there
      dataObj.socialMediaURLs[linkTypes[x]] = null;
    }
    dataObj["Web Site"] = null;

    if (linkData.length > 0) {
      //Cycle through all social link instances if more than one exists
      for (let i = 0; i < linkData.length; i++) {
        //Cycle through each social link instance's contents and add links but do not overwrite others
        for (let x = 0; x < linkData[i].length; x++) {
          const linkType = await getLinkType(setHttps(linkData[i][x].relationships.field_link_type.links.related.href));
          if (linkType === "Web Site" && dataObj["Web Site"] === null) {
            dataObj["Web Site"] = linkData[i][x].attributes.field_url.uri;
          } else if (linkTypes.includes(linkType)) {
            socialLinksArray.push(linkData[i][x].attributes.field_url.uri);
            socialUsernamesArray.push(linkData[i][x].attributes.field_url.title);
            socialMediaTypeArray.push(linkType);
          }
        }

      }

      dataObj.socialMediaURLs = socialLinksArray;
      dataObj.socialMediaUserName = socialUsernamesArray;
      dataObj.socialMediaTypes = socialMediaTypeArray;

    }
  }



  const professionData = resData.data.find(paragraph => paragraph.type === "paragraph--profession_job_title");

  if (professionData) {
    dataObj.profession.professionJobTitle = professionData.attributes.field_profession_job_title;
    dataObj.profession.codeRegLicense = professionData.attributes.field_code_reg_license;
  }
  else {
    dataObj.profession.professionJobTitle = null;
    dataObj.profession.codeRegLicense = null;
  }
  return dataObj;
}

async function getLinkType(url) {

  let requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  const res = await fetch(url, requestOptions);
  const resData = await res.json();

  const linkType = resData.data.attributes.name;
  return linkType;

}

async function getBackgroundData(url) {
  let requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  const res = await fetch(url, requestOptions);
  const resData = await res.json();

  const bgAttributes = resData.data.attributes;
  return bgAttributes;

}

async function getTagData(url) {
  let requestOptions = {
    method: 'GET',
    redirect: 'follow'
  };

  const res = await fetch(url, requestOptions);
  const resData = await res.json();

  if (resData.data[0]) {
    const tags = resData.data[0].attributes.name;
    return tags;
  }
    return;
}

//----------Layout Data functions---------------//

export async function getECardLanguage(eCardAlias) {
  let apiURL;

  if (window.location.href.includes(".dev")) {
    apiURL = process.env.REACT_APP_DEV_JSONAPI_URL;
  }
  else {
    apiURL = process.env.REACT_APP_PROD_JSONAPI_URL;
  }

  let myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  let requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(`
  ${apiURL || Settings.jsonAPIURL}/ecards?
  filter[field_ecard_alias]=${eCardAlias}`, requestOptions
  );

  let eCardGeneralData = await res.json();

  if (!eCardGeneralData.data) {
    //Error in the response
    return "en";
  }

  if (eCardGeneralData.data.length === 0) {
    //Correct response, but no results
    return "en";
  }

  return eCardGeneralData.data[0].attributes.langcode;
}



export async function getHeaderContents(logoSize, layoutLanguage) {

  let contents = {
    "brand_block": null,
    "language_menu": null,
    "main_menu": null
  }

  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(`${Settings.jsonAPIURL}/layouts?filter[langcode]=${layoutLanguage || "en"}`, requestOptions);

  const layoutData = await res.json();

  let headerFieldsHrefs = [];

  layoutData.data[0].relationships.field_brand_block ?
    headerFieldsHrefs.push(setHttps(layoutData.data[0].relationships.field_brand_block.links.related.href)) :
    headerFieldsHrefs.push(null);

  layoutData.data[0].relationships.field_language_menu ?
    headerFieldsHrefs.push(setHttps(layoutData.data[0].relationships.field_language_menu.links.related.href)) :
    headerFieldsHrefs.push(null);

  layoutData.data[0].relationships.field_main_menu ?
    headerFieldsHrefs.push(setHttps(layoutData.data[0].relationships.field_main_menu.links.related.href)) :
    headerFieldsHrefs.push(null);

  if (layoutData.data[0].relationships.field_brand_block) {
    contents.brand_block = await getBrandBlock(headerFieldsHrefs[0], logoSize);
  }

  if (layoutData.data[0].relationships.field_main_menu) {
    contents.main_menu = await getMainMenuContents(headerFieldsHrefs[2]);
  }

  return contents;
}

async function getBrandBlock(requestURL, logoSize) {

  let brandBlockContents = {
    "title": "",
    "alt": "",
    "src": "",
  };

  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(requestURL, requestOptions);
  const resData = await res.json();

  brandBlockContents.title = resData.data.relationships.field_brand_logo.data.meta.title;
  brandBlockContents.alt = resData.data.relationships.field_brand_logo.data.meta.alt;
  brandBlockContents.src = await getBrandLogo(setHttps(resData.data.relationships.field_brand_logo.links.related.href), logoSize);

  return brandBlockContents;
}

async function getBrandLogo(requestURL, logoSize) {

  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(requestURL, requestOptions);
  const resData = await res.json();

  const logoRes = await fetch(setHttps(resData.data.relationships.field_media_image.links.related.href), requestOptions);
  const logoResData = await logoRes.json();

  if (!logoResData) {
    return "";
  }

  return (
    logoResData.data.attributes.image_style_uri[logoSize]
  );

}

async function getMainMenuContents(requestURL) {

  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(requestURL, requestOptions);
  const resData = await res.json()

  return resData.data;
}

export async function getFooterContents(language) {
  let contents = {
    "legal_notice": null,
    "legal_menu": null
  }

  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(`${Settings.jsonAPIURL}/layouts?filter[langcode]=${language || "en"}`, requestOptions);

  const layoutData = await res.json();

  contents.legal_notice = layoutData.data[0].attributes.field_legal_notice;
  contents.legal_menu = await getLegalMenuContents(setHttps(layoutData.data[0].relationships.field_legal_menu.links.related.href));

  return contents;
}

async function getLegalMenuContents(requestURL) {
  var myHeaders = new Headers();
  myHeaders.append("Accept", "application/vnd.api+json");


  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow'
  };

  const res = await fetch(requestURL, requestOptions);
  const resData = await res.json()

  return resData.data;
}

function setHttps(url) {
  // let newURL = url.split("://");
  // newURL = "https://" + newURL[1];
  // return newURL;
  return url;
}

export function validateNumberFormat(number) {
  const format = /^[0-9]{3}\s[0-9]{3}\s[0-9]{4}$/
  let numberToModify;
  let isNotSpaced;
  let noSpaceNumber;

  if (format.test(number) || (number.length !== 12 && number.length !== 10)) {
    //Return the number as-is if it fits the format or can't be formatted because of different length
    return number;
  }

  if (number.includes(" ") && number.includes("-")) {
    //Control spacing discrepancies
    numberToModify = number.replaceAll("-", " ");
  } else if (!number.includes(" ") && !number.includes("-")) {
    isNotSpaced = true;
    numberToModify = number;
  }
  else {
    numberToModify = number;
  }

  const charToSplit = (numberToModify.includes(" ") && " ") || (numberToModify.includes("-") && "-")

  if (!isNotSpaced && numberToModify.includes(charToSplit)) {
    noSpaceNumber = numberToModify.split(charToSplit);
    noSpaceNumber = noSpaceNumber.join("");
  } else {
    noSpaceNumber = numberToModify;
  }
  //Incorrect amount of digits after trim
  if (noSpaceNumber.length !== 10) return number;

  let newNumber = [];
  newNumber[0] = noSpaceNumber.substring(0, 3);
  newNumber[1] = noSpaceNumber.substring(3, 6);
  newNumber[2] = noSpaceNumber.substring(6);

  newNumber = newNumber.join(" ");
  return newNumber;

}

export function composeAddress(data, noCharLimit) {
  let addressData = []
  let cutComma = true;

  data.ecardAddress.address.address_line1 && addressData.push(data.ecardAddress.address.address_line1);
  data.ecardAddress.address.address_line2 && addressData.push(data.ecardAddress.address.address_line2);
  data.ecardAddress.address.dependent_locality && addressData.push(data.ecardAddress.address.dependent_locality + ",");
  data.ecardAddress.address.locality && addressData.push(data.ecardAddress.address.locality + ",");

  //Ensure we still have space for more data
  if (addressData.join(" ").length < 30 && !noCharLimit) {
    data.ecardAddress.address.country_code && addressData.push(data.ecardAddress.address.country_code);
    cutComma = false;
  }

  if (addressData.join(" ").length < 30 && !noCharLimit) {
    data.ecardAddress.address.postal_code && addressData.push(data.ecardAddress.address.postal_code);
  }

  let str = addressData.join(" ");

  //Remove comma in front of locality if no other data follows
  if (cutComma) {
    str = str.slice(0, -1);
  }

  return str;
}
