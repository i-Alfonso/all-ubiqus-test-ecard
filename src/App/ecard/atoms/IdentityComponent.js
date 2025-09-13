import React from "react";
import "./IdentityComponent.scss";

export function IdentityComponent({ data }) {

  const [nameFontSizeClass, setNameFontSizeClass] = React.useState("");

  let textLength;

  if(document.getElementById("name-component")){
    textLength = document.getElementById("name-component").textContent.length;
  }

  React.useEffect(() => {
    if (document.getElementById("name-component")) {
      if (textLength > 24 && textLength < 28) {
        setNameFontSizeClass("smaller-font");
      }
      else if (textLength > 27) {
        setNameFontSizeClass("smallest-font");
      }
    }
  }, [textLength]);

  //Compose name only with existing data
  function composeName(data) {
    let nameData = [];

    data.identity.prefix && nameData.push(data.identity.prefix);
    data.identity.first_name && nameData.push(data.identity.first_name);
    data.identity.last_name && nameData.push(data.identity.last_name);
    data.identity.middle_name && nameData.push(data.identity.middle_name);
    data.identity.surname && nameData.push(data.identity.surname);
    data.identity.suffix && nameData.push(data.identity.suffix);

    nameData = nameData.join(" ");

    return nameData;
  }

  return (
    data &&
    <p className={`name component ${nameFontSizeClass}`} itemProp="name" id="name-component">
      {composeName(data)}
    </p>
  );
}
