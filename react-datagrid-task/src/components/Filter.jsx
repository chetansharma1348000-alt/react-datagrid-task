import React from "react";

const Filter = ({ selectedSegment, setSelectedSegment }) => {
  return (
    <select
      value={selectedSegment}
      onChange={(e) => setSelectedSegment(e.target.value)}
    >
      <option value="All">All Segments</option>
      <option value="Regular">Regular</option>
      <option value="VIP">VIP</option>
      <option value="New">New</option>
      <option value="Premium">Premium</option>
    </select>
  );
};

export default Filter;