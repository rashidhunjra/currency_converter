import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch("../../data/currencyData.json")
      .then((res) => res.json())
      .then((res) => {
        const baseRates = res[currency.toLowerCase()];
        if (baseRates) setData(baseRates);
        else setData({});
      })
      .catch(() => setData({}));
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
