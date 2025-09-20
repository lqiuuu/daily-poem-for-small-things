// src/components/PoemCard.jsx
import React from "react";
import { styleClassMap } from "../emotion";

const PoemCard = ({ poem, item, emotion, time, date, styleClass }) => {
  const style = styleClassMap[styleClass] || styleClassMap["default"];

  return (
    <div id="capture" className={`p-6 rounded-lg shadow-md border ${style}`}>
      <div id="poem-text" className="text-xl font-serif mb-2">{poem}</div>
      <p className="text-sm text-gray-600 mb-1">
        {item}・{emotion}・{time}
      </p>
      <div className="text-xs text-gray-400">{date}</div>
    </div>
  );
};

export default PoemCard;
