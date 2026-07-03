import React from "react";

function LanguageSelector() {

  return (

    <div className="language-selector">

      <label>Select Language :</label>

      <select value="javascript" disabled>

        <option value="javascript">
          JavaScript
        </option>

      </select>

    </div>

  );

}

export default LanguageSelector;