import { useEffect, useState, useCallback, useMemo } from "react";

const API_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [amount, setAmount] = useState(1);

  const [result, setResult] = useState("");
  const [rate, setRate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



  // Fetch currencies once
  useEffect(() => {

    const fetchCurrencies = async () => {

      try {

        const response = await fetch(`${API_URL}/usd.json`);

        const data = await response.json();

        setCurrencies(Object.keys(data.usd));

      } catch (error) {

        setError("Unable to load currencies");

      }

    };


    fetchCurrencies();

  }, []);




  // Currency options optimization
  const currencyOptions = useMemo(() => {

    return currencies.map((currency) => (

      <option key={currency} value={currency}>

        {currency.toUpperCase()}

      </option>

    ));

  }, [currencies]);





  // Convert currency
  const convertCurrency = useCallback(async () => {


    if (!amount || amount <= 0) {

      setError("Enter a valid amount");
      return;

    }


    try {

      setLoading(true);
      setError("");


      const response = await fetch(
        `${API_URL}/${from}.json`
      );


      const data = await response.json();


      const exchangeRate = data[from][to];


      setRate(exchangeRate);

      setResult(
        (amount * exchangeRate).toFixed(2)
      );


    } catch (error) {

      setError("Conversion failed");

    } finally {

      setLoading(false);

    }


  }, [amount, from, to]);





  // Swap currencies
  const swapCurrencies = () => {

    setFrom(to);
    setTo(from);

  };




  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-5">


      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">


        <h1 className="text-3xl font-bold text-center mb-6">
          💱 Currency Converter
        </h1>



        <input

          type="number"

          value={amount}

          onChange={(e)=>setAmount(e.target.value)}

          className="w-full border rounded-xl p-3 mb-5"

          placeholder="Enter amount"

        />



        <div className="flex items-center gap-3">


          <select

            value={from}

            onChange={(e)=>setFrom(e.target.value)}

            className="flex-1 border rounded-xl p-3"

          >

            {currencyOptions}

          </select>



          <button

            onClick={swapCurrencies}

            className="bg-blue-600 text-white rounded-full px-4 py-3 hover:rotate-180 transition"

          >

            ⇄

          </button>




          <select

            value={to}

            onChange={(e)=>setTo(e.target.value)}

            className="flex-1 border rounded-xl p-3"

          >

            {currencyOptions}

          </select>



        </div>




        <button

          onClick={convertCurrency}

          disabled={loading}

          className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 disabled:bg-gray-400"

        >

          {loading ? "Converting..." : "Convert Currency"}

        </button>





        {error && (

          <p className="text-red-500 text-center mt-4">

            {error}

          </p>

        )}






        {result && !error && (

          <div className="mt-6 bg-blue-50 rounded-xl p-5 text-center">


            <h2 className="text-2xl font-bold text-blue-700">

              {result} {to.toUpperCase()}

            </h2>


            <p className="text-gray-500 mt-2">

              1 {from.toUpperCase()} = {rate} {to.toUpperCase()}

            </p>


          </div>

        )}



      </div>

    </div>

  );
}


export default CurrencyConverter;