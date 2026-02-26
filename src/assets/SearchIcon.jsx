import React from "react";

const SearchIcon = (props) => {
  return (
    <svg
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        stroke="#030E12"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        d="M11 20a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM18.93 20.689c.53 1.6 1.74 1.76 2.67.36.85-1.28.29-2.33-1.25-2.33-1.14-.01-1.78.88-1.42 1.97Z"
      />
    </svg>
  );
};

export default SearchIcon;