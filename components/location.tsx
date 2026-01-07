const Location = () => {
  return (
    <section className="px-6 md:px-16 py-20 bg-white">
      <div className="max-w-7xl mx-auto relative h-[500px] rounded-[40px] overflow-hidden shadow-lg">
        
        <div className="absolute inset-0 z-0">
          <img 
            src="../map.png" 
            alt="Xarita" 
            className="w-full h-full object-cover grayscale opacity-50"
          />
          <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-[#27ae60] rounded-full border-4 border-white shadow-lg animate-ping absolute"></div>
            <div className="w-6 h-6 bg-[#27ae60] rounded-full border-4 border-white shadow-lg relative"></div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[90%] md:w-auto bg-white rounded-[30px] p-8 md:p-12 shadow-2xl z-10 flex flex-col md:flex-row items-center gap-8 border border-gray-50">
          <div className="max-w-xs text-center md:text-left">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Location of our Hotelos</h3>
            <p className="text-gray-500 text-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-gray-50 border border-gray-100 px-6 py-4 rounded-full w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
            />
            <button className="bg-[#27ae60] text-white px-10 py-4 rounded-full font-bold hover:bg-green-700 transition shadow-md w-full sm:w-auto">
              Contact
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Location;