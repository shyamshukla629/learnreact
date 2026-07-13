import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter your name");
      return;
    }

    // Add the new name to the list
    setNames([...names, name]);

    // Clear the input
    setName("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-300 ">
      <div className="w-full max-w-md rounded-xl bg-gray-700 p-6 shadow-lg ">
        <h1 className="mb-6 text-center text-3xl font-bold ">
          Name List
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-4 w-full rounded-lg border  bg-amber-400 p-3 focus:border-blue-500 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Submit
          </button>
        </form>

        {/* Display List */}
        {names.length > 0 && (
          <div className="mt-6">
            <h2 className="mb-3 text-xl font-semibold  bg-orange-800">
              Submitted Names
            </h2>

            <ul className="space-y-2  bg-green-400">
              {names.map((item, index) => (
                <li
                  key={index}
                  className="rounded-lg bg-blue-100 p-3 "
                >
                  {index + 1}. {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;