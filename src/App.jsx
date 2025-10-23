import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {

  const [displayValue, setDisplayValue] = useState("10 Things That Require Zero Talent");

 
  const handleButtonClick = (label) => {
    switch (label) {
      case "1":
        setDisplayValue("Being On Time");
        break;
      case "2":
        setDisplayValue("Making An Effort");
        break;
      case "3":
        setDisplayValue("Being High Energy");
        break;
      case "4":
        setDisplayValue("Having A Positive Attitude");
        break;
      case "5":
        setDisplayValue("Being Passionate");
        break;
      case "6":
        setDisplayValue("Using Good Body Language");
        break;
      case "7":
        setDisplayValue("Being Coachable");
        break;
      case "8":
        setDisplayValue("Doing A Little Extra");
        break;
      case "9":
        setDisplayValue("Being Prepared");
        break;
      case "0":
        setDisplayValue("Having A Strong Work Ethic");
        break;
      case "NAME":
        setDisplayValue("KIRBY JOSHUA BONDOC");
        break;
      case "SUBJ":
        setDisplayValue("C-PCIT9");
        break;
      default:
        setDisplayValue("10 Things That Require Zero Talent");
        break;
    }
  };

  return (
    <div className="container">
      <div className="calculator">
 
        <h1 className="header">KIRBY JOSHUA BONDOC - IT3A</h1> 

       
        <Display value={displayValue} />


        <div className="buttons">
          <Button label="7" onClick={() => handleButtonClick("7")} />
          <Button label="8" onClick={() => handleButtonClick("8")} />
          <Button label="9" onClick={() => handleButtonClick("9")} />

          <Button label="4" onClick={() => handleButtonClick("4")} />
          <Button label="5" onClick={() => handleButtonClick("5")} />
          <Button label="6" onClick={() => handleButtonClick("6")} />

          <Button label="1" onClick={() => handleButtonClick("1")} />
          <Button label="2" onClick={() => handleButtonClick("2")} />
          <Button label="3" onClick={() => handleButtonClick("3")} />

          <Button label="NAME" onClick={() => handleButtonClick("NAME")} />
          <Button label="0" onClick={() => handleButtonClick("0")} />
          <Button label="SUBJ" onClick={() => handleButtonClick("SUBJ")} />
        </div>
      </div>
    </div>
  );
}
