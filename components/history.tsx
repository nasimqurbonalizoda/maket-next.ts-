const History = () => {
  return (
    <section className="px-6 md:px-16 py-20 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-[#f8fdfb] rounded-[40px] overflow-hidden p-8 md:p-16">
        <div className="md:w-1/2">
          <img 
            src="../image (4).png" 
            alt="History" 
            className="rounded-3xl shadow-lg w-full object-cover h-[400px]"
          />
        </div>
        
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Discover our History
          </h2>
          <div className="space-y-4 text-gray-500 text-lg leading-relaxed">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy.
            </p>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy Lorem Ipsum is simply 
              dummy text of the printing and typesetting industry.
            </p>
          </div>
          <button className="bg-[#27ae60] text-white px-10 py-4 rounded-full font-bold hover:bg-green-700 transition shadow-md">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default History;