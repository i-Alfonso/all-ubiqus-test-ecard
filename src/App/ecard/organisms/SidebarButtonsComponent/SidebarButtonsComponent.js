import React from "react";
import { useState } from "react";

import "./SidebarButtonsComponent.scss";
import { MobileMainMenu } from "../../molecules/MobileMainMenu/MobileMainMenu";
import { SidebarMenus } from "../../molecules/SidebarMenus/SidebarMenus";
import { useOnClickOutside } from "../../../../utils";

export function SidebarButtonsComponent({backRef, frontRef ,data, messages, lang, hasECard }) {

  const [shareMenuActive, setShareMenuActive] = useState(false);
  const [mainMenuActive, setMainMenuActive] = useState(false);
  const [featuresMenuActive, setFeaturesMenuActive] = useState(false);
  const [addonsMenuActive, setAddonsMenuActive] = useState(false);
  const [languageMenuActive, setLanguageMenuActive] = useState(false);

  const featuresMenuRef = React.useRef();
  const shareMenuRef = React.useRef();
  const mobileMainMenuRef = React.useRef();

  const featuresMenuButtonRef = React.useRef();
  const shareMenuButtonRef = React.useRef();
  const mobileMainMenuButtonRef = React.useRef();

  function resetStatesAndCloseMenus(setMenuStatesArray){
    for(let i = 0; i < setMenuStatesArray.length; i++){
      setMenuStatesArray[i](false);
    }
    removeUnselectedStateAll();
    removeActiveStateAll();
  }

  useOnClickOutside([
    featuresMenuRef, 
    shareMenuRef,
    mobileMainMenuRef,
    featuresMenuButtonRef,
    shareMenuButtonRef,
    mobileMainMenuButtonRef,
  ], () => resetStatesAndCloseMenus([setShareMenuActive, setMainMenuActive, setFeaturesMenuActive]));

  function removeActiveStateAll() {
    const buttons = document.querySelectorAll(".sidebar-button");
    buttons.forEach(button => {
      button.classList.remove("open");
    });
  }

  function setUnselectedStateAll() {
    const buttons = document.querySelectorAll(".sidebar-button");
    buttons.forEach(button => {
      button.classList.add("unselected");
    });
  }

  function removeUnselectedStateAll() {
    const buttons = document.querySelectorAll(".sidebar-button");
    buttons.forEach(button => {
      button.classList.remove("unselected");
    });
  }

  return (
    <>{hasECard &&
      <SidebarMenus
        frontRef={frontRef}
        backRef={backRef}
        messages={messages}
        data={data}
        setShareMenuActive={setShareMenuActive}
        shareMenuActive={shareMenuActive}
        setFeaturesMenuActive={setFeaturesMenuActive}
        featuresMenuActive={featuresMenuActive}
        setAddonsMenuActive={setAddonsMenuActive}
        addonsMenuActive={addonsMenuActive}
        setMainMenuActive={setMainMenuActive}
        removeActiveStateAll={removeActiveStateAll}
        setUnselectedStateAll={setUnselectedStateAll}
        removeUnselectedStateAll={removeUnselectedStateAll}
        setLanguageMenuActive={setLanguageMenuActive}
        featuresMenuRef={featuresMenuRef}
        shareMenuRef={shareMenuRef}
        featuresMenuButtonRef={featuresMenuButtonRef}
        shareMenuButtonRef={shareMenuButtonRef}
      />}
      <MobileMainMenu
        messages={messages}
        setAddonsMenuActive={setAddonsMenuActive}
        mainMenuActive={mainMenuActive}
        setShareMenuActive={setShareMenuActive}
        setMainMenuActive={setMainMenuActive}
        removeActiveStateAll={removeActiveStateAll}
        setFeaturesMenuActive={setFeaturesMenuActive}
        setUnselectedStateAll={setUnselectedStateAll}
        removeUnselectedStateAll={removeUnselectedStateAll}
        setLanguageMenuActive={setLanguageMenuActive}
        languageMenuActive={languageMenuActive}
        lang={lang}
        mobileMainMenuButtonRef={mobileMainMenuButtonRef}
        mobileMainMenuRef={mobileMainMenuRef}
      />
    </>
  );
}
