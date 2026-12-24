
import { useState } from "react";
import { FiFilter, FiX } from "react-icons/fi";


export default function FilterSidebar() {

  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const clearAll = () => {
    console.log("Clear all filters");
  };

  
  return (
    <>
      <button
        onClick={toggleSidebar}
        type="button"
        className="flex items-center gap-2 px-4 py-2 bg-black text-white border border-yellow-700 rounded-md hover:bg-gray-800"
      >
        <FiFilter className="text-lg" />
        <span>Filters</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={toggleSidebar}></div>
      )}

      <div className={`fixed top-0 right-0 h-full w-52 sm:w-80 text-white border bg-black z-50 shadow-lg transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "translate-x-full"}`} 
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">Filters</h2>
          <div className="flex gap-4">
            <button
              onClick={clearAll}
              type="button"
              className="text-blue-500 hover:underline"
            >
              Clear All
            </button>
            <button onClick={toggleSidebar} type="button">
              <FiX className="text-lg" />
            </button>
          </div>
        </div>
        <div className="p-4 space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Icon Description</h3>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Option 1
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Option 2
              </label>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Category</h3>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Category 1
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Category 2
              </label>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Formats</h3>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Hardcover
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Paperback
              </label>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Price</h3>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                £0 - £10
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                £10 - £20
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                £20 - £50
              </label>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Languages</h3>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2" htmlFor="radio1">
                <input type="radio" id="radio1" name="language"/>
                English
              </label>
              <label className="flex items-center gap-2" htmlFor="radio2">
                <input type="radio" id="radio2" name="language"/>
                French 
              </label>
              <label className="flex items-center gap-2" htmlFor="radio3">
                <input type="radio" id="radio3" name="language"/>
                German
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
    
  );
}
