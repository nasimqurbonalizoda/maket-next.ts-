import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonial = () => {
  return (
    <section className="px-6 md:px-16 py-20 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center bg-gray-50 rounded-[40px] overflow-hidden relative">
        
        <div className="md:w-2/3 p-10 md:p-20 relative">
          <span className="text-6xl text-green-500 opacity-20 absolute top-10 left-10 font-serif">“</span>
          <p className="text-gray-600 text-lg italic leading-relaxed mb-8 relative z-10">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy Lorem Ipsum is simply 
            dummy text of the printing and typesetting industry. Lorem Ipsum has been 
            the industry's standard dummy Lorem Ipsum is simply dummy text of the 
            printing and typesetting industry.
          </p>
          <div>
            <h4 className="text-2xl font-bold text-gray-900">Alexandr Ivchenko</h4>
            <p className="text-gray-400 font-medium">Businessman</p>
          </div>
        </div>

        <div className="md:w-1/3 h-full">
          <img 
            src="../Mask Group.png" 
            alt="Client" 
            className="w-full h-full object-cover min-h-[400px]"
          />
        </div>

        <div className="absolute bottom-10 left-10 flex gap-4">
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-white hover:shadow-md transition">
            <FaChevronLeft />
          </button>
          <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-green-500 hover:bg-green-50 transition">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;