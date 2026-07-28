import React from "react";

const SortHeader = ({ label, column, sortConfig, onSort }) => {
  const getArrow = () => {
    if (sortConfig.key !== column) return "";
    return sortConfig.direction === "ascending" ? " ▲" : " ▼";
  };

  return (
    <th
      onClick={() => onSort(column)}
      style={{ cursor: "pointer", userSelect: "none" }}
    >
      {label}
      {getArrow()}
    </th>
  );
};

export default SortHeader;