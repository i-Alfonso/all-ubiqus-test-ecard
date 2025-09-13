import React from "react";
import parse from "html-react-parser";

export function CustomTextComponent({data}){

    return(
        data.ecardCustomText&&
        <div className="custom-text component">
            {parse(data.ecardCustomText.richText.value)}
        </div>    
    );

}
