import { useState } from 'react'

function App() {
  const [isVisible, setIsVisible]= useState(false);

    const toggleVisibility = () => {
      setIsVisible(!isVisible);
    };

  return (
    
   <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 p-4">
      <h1 className="text-3xl font-bold mb-6">Show / Hide Toggle App</h1>
      
      <button
        onClick={toggleVisibility}
        className="px-6 py-2 mb-4 bg-amber-400 text-white rounded-md hover:bg-amber-600 transition-colors"
      >
        {isVisible ? "Hide Content" : "Show Content"}
      </button>

      {isVisible && (
        <div className="p-4 bg-amber-200 text-gray-300 rounded shadow-md text-center max-w-md">
          <p className="text-gray-700 flex flex-col items-center">
          <p> Why did the scarecrow win an award?</p>
           <p>Because he was outstanding in his field! (¬‿¬).</p>
          <p> Why don’t skeletons fight each other?</p>
          <p>  They don’t have the guts! (¬‿¬)</p>
          </p>
        </div>
      )}
    </div>
  )
}

export default App
