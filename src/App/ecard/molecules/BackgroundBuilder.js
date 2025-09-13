import React from "react";
import { ParticleBackground } from "./ParticleBackground/ParticleBackground";
import Granim from "granim";
import { hexToRgb } from "../../../utils";

const backgroundObjectArray = [
  {
    "backgroundName": "Papercraft",               //User-friendly name (UI Name)
    "backgroundID": "papercraft",                 //Internal name used for classNames and background searching
    "stylesheet": "PapercraftBackground.scss",    //(backgroundID with capital letters + "Background").scss
    "requiredShapes": "5",                        //Constant for each background, 5 here
    "printVersionReqShapes": "3",
    "theme": "original",                          //Default should always be "original"
    "additionalConfig": "right",                  //Universal field for classes added to backgrounds for specific effects
    "disallowFlip": false,                        //Used for effects like the envelope one. Can be safely ignored for this one
  },
  {
    "backgroundName": "Gradient",
    "backgroundID": "gradient",
    "stylesheet": "GradientBackground.scss",
    "requiredShapes": "4",
    "printVersionReqShapes": "3",
    "colors": {
      "color0": "#def1f8",
      "color1": "#ffe2a4",
      "color2": "#ffaac2",
      "color3": "#cae5f3"
    }
  },
  {
    "backgroundName": "Envelope",
    "backgroundID": "envelope",
    "stylesheet": "EnvelopeBackground.scss",
    "requiredShapes": "2",
    "disallowFlip": true,
    "usesParticles": true,
    "colors": {},
    "particleOptions": {
      "width": "100%",
      "height": "100%",
      "fullScreen": false,
      "background": {
        "color": {
          "value": "rgb(241, 160, 9)"
        }
      },
      "fpsLimit": 120,
      "particles": {
        "color": {
          "value": "#ffffff"
        },
        "collisions": {
          "enable": false
        },
        "move": {
          "direction": "left",
          "enable": true,
          "outModes": {
            "default": "out"
          },
          "random": false,
          "speed": 1,
          "straight": true
        },
        "number": {
          "value": 35
        },
        "opacity": {
          "value": 0.25
        },
        "shape": {
          "type": "circle"
        },
        "size": {
          "random": true,
          "value": 30
        }
      },
      "detectRetina": true
    }

  }]

export function BackgroundBuilder({ backgroundID, backgroundAttributes }) {

  let backgroundData;

  React.useEffect(() => {

    if (backgroundData) {
      import(`./CSSBackgrounds/${backgroundData.stylesheet}`);
      document.getElementById("ecard").classList.add(`${backgroundAttributes ? backgroundAttributes.field_orientation : "right"}`);
      document.getElementById("ecard").classList.add(`${backgroundData.backgroundID}-layout`);
      backgroundData.disallowFlip ? document.getElementById("container").classList.add("no-flip") : <></>;
      if (backgroundData.backgroundID === "gradient") {
        generateGradientBackground();
      } else {
        generateShapes();
      }

    }

  })

  if (backgroundID && backgroundID !== "default") {
    backgroundData = backgroundObjectArray.find(bg => {
      return (
        bg.backgroundID === backgroundID
      );
    })
  }

  if (!backgroundData || !document.getElementById("ecard")) {
    return (
      <div className="ecard-bg default-bg" id="background" style={{ backgroundColor: "rgb(235,235,235)", height: "100%", width: "100%", zIndex: "-1" }} />
    );
  }

  function generateShapes() {

    const container = document.getElementById("background");

    if (backgroundAttributes) {
      container.classList.add(backgroundAttributes.field_theme || "original");
    }
    else {
      container.classList.add("original");
    }


    for (let i = 0; i < Number(backgroundData.requiredShapes); i++) {
      let shape = document.createElement("div");

      if (document.getElementsByClassName(`shape${i}`).length === 0) {
        if (backgroundAttributes) {
          shape.classList.add(`shape${i}`, `${backgroundAttributes.field_theme || "original"}`);
          if (backgroundID === "papercraft" && backgroundAttributes) {
            shape.classList.add(`${backgroundAttributes.field_orientation ? backgroundAttributes.field_orientation : "right"}`)
          }
        }
        else {
          shape.classList.add(`shape${i}`, `${"original"}`, `${backgroundData.additionalConfig ? backgroundData.additionalConfig : "no-config"}`);
        }
        container.appendChild(shape);
      }
    }

  }

  function generateGradientBackground() {

    const container = document.getElementById("background");

    for (let i = 0; i < Number(backgroundData.requiredShapes); i++) {
      let shape = document.createElement("canvas");

      if (document.getElementsByClassName(`shape${i}`).length === 0) {
        shape.classList.add(`shape${i}`);

        if (i !== 0) {
          shape.style.width = "800px";
          shape.style.height = "800px";
        }

        shape.id = `shape${i}`;


        container.appendChild(shape);



      }
    }

    let colors = [
      "#def1f8",
      "#ffe2a4",
      "#ffaac2",]

    if (backgroundAttributes) {
      colors[0] = backgroundAttributes.field_color[0].color
      colors[1] = backgroundAttributes.field_color[1].color
      colors[2] = backgroundAttributes.field_color[2].color
    }

    let firstColorHexToRGB = hexToRgb(colors[0]);
    let secondColorHexToRGB = hexToRgb(colors[1]);
    let thirdColorHexToRGB = hexToRgb(colors[2]);

    new Granim({
      element: "#shape0",
      direction: "left-right",
      states: {
        "default-state": {
          gradients: [
            [
              { color: colors[1], pos: 0 },
              { color: colors[1], pos: 1 }
            ],
            [
              { color: colors[2], pos: 0 },
              { color: colors[2], pos: 1 }
            ],
            [
              { color: colors[0], pos: 0 },
              { color: colors[0], pos: 1 }
            ]
          ],
          loop: true,
          transitionSpeed: 2000
        }
      }
    });

    new Granim({
      element: "#shape1",
      direction: "radial",
      states: {
        "default-state": {
          gradients: [
            [
              { color: `rgba(${firstColorHexToRGB.r.toString()}, ${firstColorHexToRGB.g.toString()}, ${firstColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[0], pos: 0.7 },
              { color: colors[0], pos: 1 }
            ],
            [
              { color: `rgba(${secondColorHexToRGB.r.toString()}, ${secondColorHexToRGB.g.toString()}, ${secondColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[1], pos: 0.7 },
              { color: colors[1], pos: 1 }
            ],
            [
              { color: `rgba(${thirdColorHexToRGB.r.toString()}, ${thirdColorHexToRGB.g.toString()}, ${thirdColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[2], pos: 0.7 },
              { color: colors[2], pos: 1 }
            ]
          ],
          transitionSpeed: 2000,
          loop: true
        }
      }
    });

    new Granim({
      element: "#shape2",
      direction: "radial",
      states: {
        "default-state": {
          gradients: [
            [
              { color: `rgba(${thirdColorHexToRGB.r.toString()}, ${thirdColorHexToRGB.g.toString()}, ${thirdColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[2], pos: 0.7 },
              { color: colors[2], pos: 1 }
            ],
            [
              { color: `rgba(${firstColorHexToRGB.r.toString()}, ${firstColorHexToRGB.g.toString()}, ${firstColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[0], pos: 0.7 },
              { color: colors[0], pos: 1 }
            ],
            [

              { color: `rgba(${secondColorHexToRGB.r.toString()}, ${secondColorHexToRGB.g.toString()}, ${secondColorHexToRGB.b.toString()}, 0)`, pos: 0 },
              { color: colors[1], pos: 0.7 },
              { color: colors[1], pos: 1 }
            ]
          ],
          transitionSpeed: 2000,
          loop: true
        }
      }
    });

    new Granim({
      element: "#shape3",
      direction: "left-right",
      states: {
        "default-state": {
          gradients: [
            [
              { color: "rgba(0,0,0,.04)", pos: 0 },
              { color: `rgba(254,254,254, .2)`, pos: .2 }

            ]
          ],
          loop: true,
          transitionSpeed: 2000
        }
      }
    })

  }

  return (
    <div style={{ zIndex: "-15" }} className={`ecard-bg ecard-background-${backgroundData.backgroundID}`} id="background">
      {backgroundData.usesParticles && <ParticleBackground particleOptions={backgroundData.particleOptions} />}
    </div>
  );
}

export function buildStaticBackground(data) {
  const printFront = document.getElementById("print-bg-container-front");
  const printBack = document.getElementById("print-bg-container-back");
  let backgroundData;

  if (data.backgroundID && data.backgroundID !== "default") {
    backgroundData = backgroundObjectArray.find(bg => {
      return (
        bg.backgroundID === data.backgroundID
      );
    })
  }

  if (!backgroundData) {
    return;
  }

  if (backgroundData.theme) {
    printFront.classList.add(data.backgroundAttributes.field_theme || "original");
    printBack.classList.add(data.backgroundAttributes.field_theme || "original");
  }

  printFront.classList.add(data.backgroundID);
  printBack.classList.add(data.backgroundID);

  const usesCustomColors = data.backgroundAttributes.field_color?true:false;

  generateDivsForPrintBG(data, printFront, printBack, backgroundData, usesCustomColors);


}

function generateDivsForPrintBG(data, printFront, printBack, backgroundData, usesCustomColors) {

  let colors = [];
  if(usesCustomColors){

    for(let i = 0; i<backgroundData.printVersionReqShapes; i++){
      colors.push(hexToRgb(data.backgroundAttributes.field_color[i].color))
    }
  }

  for (let i = 0; i < Number(backgroundData.printVersionReqShapes); i++) {
    let shapeF = document.createElement("div");
    let shapeB = document.createElement("div");

    if (document.getElementsByClassName(`front-print-shape${i}`).length === 0) {
      if (!usesCustomColors) {
        shapeF.classList.add(`front-print-shape${i}`, `${data.backgroundAttributes.field_theme || "original"}`);
      }
      else{
        shapeF.classList.add(`front-print-shape${i}`);
        shapeF.style.background = `radial-gradient(circle, rgba(${colors[i].r},${colors[i].g},${colors[i].b},1) 0%, rgba(${colors[i].r},${colors[i].g},${colors[i].b},0) 70%)`
      }
      printFront.appendChild(shapeF);

    }

    if (document.getElementsByClassName(`back-print-shape${i}`).length === 0) {
      if (!usesCustomColors) {
        shapeB.classList.add(`back-print-shape${i}`, `${data.backgroundAttributes.field_theme || "original"}`);
      }
      else{
        shapeB.classList.add(`back-print-shape${i}`);
        shapeB.style.background = `radial-gradient(circle, rgba(${colors[i].r},${colors[i].g},${colors[i].b},1) 0%, rgba(${colors[i].r},${colors[i].g},${colors[i].b},0) 70%)`
      }
      printBack.appendChild(shapeB);
    }
  }
}
