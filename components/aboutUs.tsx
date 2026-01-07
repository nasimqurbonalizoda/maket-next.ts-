import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="px-6 md:px-16 py-20 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center bg-[#f0f9f6] rounded-[40px] overflow-hidden shadow-sm">
        
        <div className="md:w-1/2 bg-white flex items-center justify-center p-20 h-full min-h-[400px]">
          <div className="text-center">
            <div className="flex flex-col items-center">
               <svg width="150" height="80" viewBox="0 0 150 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 60L40 30L70 55L110 20L140 45" stroke="black" strokeWidth="3" strokeLinecap="round"/>
                  <rect x="35" y="25" width="5" height="10" fill="black"/>
               </svg>
               <h2 className="text-3xl font-medium tracking-[0.2em] mt-4 uppercase">Perfect Place</h2>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 p-10 md:p-20 space-y-8">
          <h2 className="text-5xl font-bold text-gray-900">About Us</h2>
          
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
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

          <button className="bg-[#27ae60] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-green-700 transition-all transform hover:scale-105 active:scale-95">
            Read More
          </button>
        </div>

      </div>
    </section>
  );
}