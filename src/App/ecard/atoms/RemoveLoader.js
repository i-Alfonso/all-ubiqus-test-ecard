import React from "react";

export function RemoveLoader(){

    return(
        React.useEffect(()=>{
            const loader = document.getElementById('___loader');
            if (loader) loader.parentNode.removeChild(loader)
        },[])
    );
}
