import React from 'react';
import { useParams } from 'react-router-dom';
import { ECardContainer } from '../../organisms/ECardContainer/ECardContainer';
import { SidebarButtonsComponent } from '../../organisms/SidebarButtonsComponent/SidebarButtonsComponent';
import "./ECard.scss";
import { getECardByAlias, updatePageTitle } from '../../../../utils';
import { GetPrintableECard } from '../../organisms/GetPrintableECard';
import { Navigate } from 'react-router-dom';

export function ECard({ staticData, messages, lang }) {

  const [eCardDataObject, setECardDataObject] = React.useState("");

  const { userAlias } = useParams();
  const { eCardAlias } = useParams();

  React.useEffect(() => {
    setECardDataObject("");
    getECardByAlias("/"+userAlias+"/"+eCardAlias)
    .then(data => setECardDataObject(data));
  }, [lang, userAlias, eCardAlias]);

  const frontRef = React.useRef(null);
  const backRef = React.useRef(null);

  let eCardData;

  if (eCardDataObject === ""){
    return;
  }

  if (eCardDataObject === "no-data") {
    eCardData = staticData.userData.find(ecard => {
      return (
        ecard.eCardAlias === eCardAlias &&
        ecard.userAlias === userAlias
      );
    });
  }

  updatePageTitle("personal", eCardDataObject);

  return (
    (eCardDataObject && eCardDataObject !== "no-data")||eCardData ?
      <div className="ecard-area">
        <ECardContainer data={(eCardDataObject && eCardDataObject !== "no-data"?eCardDataObject:null)||eCardData} messages={messages} />
        <div id='sidebar' className='sidebar-wrapper'>
          <SidebarButtonsComponent backRef={backRef} frontRef={frontRef} hasECard data={(eCardDataObject && eCardDataObject !== "no-data"?eCardDataObject:null)||eCardData} messages={messages} lang={lang} />
        </div>
        <div className="print" id="print">
        <GetPrintableECard backRef={backRef} frontRef={frontRef} data={(eCardDataObject && eCardDataObject !== "no-data"?eCardDataObject:null)||eCardData} messages={messages} />
      </div>
      </div> :
      <Navigate to={"/404"} replace />
  );
}
