import React, { useId, useState, useRef, useEffect } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDropdownDisable = false,
  className = "",
}) {
  const amountInputId = useId();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Function to handle outside clicks to close the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle currency selection from the custom list
  const handleSelect = (currency) => {
    onCurrencyChange && onCurrencyChange(currency);
    setIsDropdownOpen(false);
  };

  // Custom Tailwind utility classes to hide the scrollbar while keeping scrolling functionality
  // [scrollbar-width:none] for Firefox, [-ms-overflow-style:none] for IE/Edge, and [&::-webkit-scrollbar]:hidden for WebKit (Chrome/Safari)
  const scrollbarHideClass = "[scrollbar-width:none] [-ms-overflow-style:none]";

  return (
    <div
      className={`bg-gray-800/70 p-4 rounded-xl text-lg flex shadow-inner ${className}`}
    >
      <div className="w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-gray-300/70 mb-2 inline-block text-sm uppercase font-medium"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          className="outline-none w-full bg-transparent text-white font-semibold text-2xl py-1.5"
          type="number"
          placeholder="0.00"
          disabled={amountDisable}
          value={amount}
          min="0"
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>

      <div
        className="w-1/2 flex flex-wrap justify-end text-right relative"
        ref={dropdownRef}
      >
        <p className="text-gray-300/70 mb-2 w-full text-sm uppercase font-medium">
          Currency
        </p>

        {/* Custom Dropdown Trigger Button - Border removed */}
        <button
          type="button"
          className={`rounded-lg px-3 py-1 bg-gray-700 text-white cursor-pointer outline-none transition duration-150 flex items-center justify-between ${
            currencyDropdownDisable ? "opacity-50 cursor-not-allowed" : ""
          }`}
          onClick={() =>
            !currencyDropdownDisable && setIsDropdownOpen((prev) => !prev)
          }
          disabled={currencyDropdownDisable}
        >
          <span className="font-semibold">{selectCurrency.toUpperCase()}</span>
          {/* Simple Chevron Icon */}
          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>

        {/* Custom Dropdown List Container - Border removed */}
        {isDropdownOpen && !currencyDropdownDisable && (
          <div className="absolute top-full right-0 mt-2 z-10 w-full max-w-[120px] rounded-lg shadow-xl bg-gray-700">
            {/* Added scrollbar hiding classes */}
            <ul
              className={`max-h-[350px] overflow-y-auto p-1 ${scrollbarHideClass} [&::-webkit-scrollbar]:hidden`}
            >
              {currencyOptions.map((currency) => (
                <li
                  key={currency}
                  className="px-2 py-1.5 text-white text-center hover:bg-indigo-600 rounded-md transition duration-150 cursor-pointer"
                  onClick={() => handleSelect(currency)}
                >
                  {currency.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default InputBox;
