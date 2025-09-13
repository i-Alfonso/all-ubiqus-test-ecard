import FileSaver from "file-saver";
import Settings from "./VCardBuilder.json";

export function VCardBuilder(data) {

  if (!data) {
    return;
  }

  let attributes = {}
  let noAddress = true;

  if (!data.identity) {
    console.log("No identity component found");
    return;
  }

  if (!data.identity.first_name && !data.identity.middle_name && !data.identity.last_name && !data.identity.surname) {
    console.log("Name fields are empty and are required for vCard generation");
    return;
  }

  attributes.firstName = data.identity.first_name || null;
  attributes.middleName = data.identity.middle_name || null;
  attributes.lastName = data.identity.last_name || null;
  attributes.surname = data.identity.surname || null;
  attributes.prefix = data.identity.prefix || null;

  if (data.profession) {
    attributes.jobTitle = data.profession.professionJobTitle || null;
  }

  if (data.ecardEmail) {
    attributes.email = data.ecardEmail.email || null;
  }

  if (data.ecardAddress.address) {
    attributes.adrLine1 = data.ecardAddress.address.address_line1 || "";
    attributes.adrLine2 = data.ecardAddress.address.address_line2 || "";
    attributes.depLocality = data.ecardAddress.address.dependent_locality || "";
    attributes.locality = data.ecardAddress.address.locality || "";
    attributes.postalCode = data.ecardAddress.address.postal_code || "";
    attributes.countryCode = data.ecardAddress.address.country_code || "";
    noAddress = false;
  }

  if (data.organization) {
    attributes.organization = data.organization.name || null;
  }

  if (data.photo) {
    attributes.photo = data.photo || null;
    attributes.photoType = data.photoType || null;
  }

  let file = new Blob([
    
    `BEGIN:VCARD
VERSION:3.0
N:${attributes.lastName || attributes.surname || ""};${attributes.firstName || ""};${attributes.middleName || ""};${attributes.prefix || ""};
FN:${attributes.prefix ? attributes.prefix + " " : ""}${(attributes.firstName&&attributes.firstName + " ") ||""}${(attributes.middleName && attributes.middleName + " " )||""}${(attributes.lastName && attributes.lastName +" " )||""}${attributes.surname ? attributes.surname :""}
${attributes.jobTitle ? "TITLE:" + attributes.jobTitle : ""}
${attributes.email ? "EMAIL:" + attributes.email : ""}
${data.phone && generatePhoneAttributes(data.phone)}
${!noAddress?`ADR;type=WORK;type=pref:;;${attributes.adrLine1} ${attributes.adrLine2};${attributes.depLocality};${attributes.locality};${attributes.postalCode};${attributes.countryCode}`:""}
${attributes.organization ? "ORG:" + attributes.organization : ""}
${data.photo?"":"PHOTO;TYPE=PNG;ENCODING=b:"+Settings.defaultContactPhoto64}
${data["Web Site"]?"URL:"+data["Web Site"]:""}
${data.socialMediaURLs && generateSocialProfileAttributes(data.socialMediaURLs, data.socialMediaTypes)}
SOCIALPROFILE;TYPE=Ubiqus.me:${window.location.href}
END:VCARD`
  ], { type: "text/vcard;charset=utf-8" });

  FileSaver.saveAs(file, `${attributes.firstName || ""} ${attributes.lastName || attributes.surname || ""}.vcf`, { autoBom: false });

  function generatePhoneAttributes(telephoneArray) {

    let output = [];

    for (let i = 0; i < telephoneArray.length; i++) {
      output.push(`TEL;type=WORK:${telephoneArray[i]}`);
    }

    return (output.join("\n"));
  }

  function generateSocialProfileAttributes(socialProfiles, socialProfileTypes){
    const supportedSocialMedia = ["Facebook", "Twitter", "Whatsapp", "Instagram", "LinkedIn", "Reddit", "TikTok", "Yelp"];
    let output = [];

    for(let i = 0; i < socialProfiles.length; i++){

      if(supportedSocialMedia.includes(socialProfileTypes[i])){
        output.push(`SOCIALPROFILE;TYPE=${socialProfileTypes[i].toLowerCase()}:${socialProfiles[i]}`);
      }
    }

    return(output.join("\n"));
  }

}