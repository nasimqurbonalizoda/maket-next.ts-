import { FaPlay, FaMapMarkerAlt, FaCalendarAlt, FaUserFriends, FaSearch } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative px-6 md:px-16 py-12 bg-[#f8fdfb]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Find your perfect <br /> place to stay
          </h1>
          <p className="text-gray-500 text-lg max-w-md">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          
          <button className="flex items-center gap-3 text-gray-800 font-semibold hover:text-green-600 transition">
            <span className="w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-green-500 text-sm">
              <FaPlay className="ml-1" />
            </span>
            Watch video
          </button>
        </div>

        <div className="md:w-1/2 relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="../image.png" 
              alt="Beautiful house"
              className="w-full h-[450px] object-cover"
            />
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-[90%] max-w-5xl bg-white rounded-full shadow-xl p-4 hidden md:flex items-center justify-between border border-gray-50">
        
        <div className="flex items-center gap-3 px-6 border-r border-gray-100">
          <FaMapMarkerAlt className="text-green-500" />
          <div>
            <p className="text-sm font-bold text-gray-900">Location</p>
            <p className="text-xs text-gray-400 font-medium">United States</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 border-r border-gray-100">
          <FaCalendarAlt className="text-green-500" />
          <div>
            <p className="text-sm font-bold text-gray-900">Check in</p>
            <p className="text-xs text-gray-400 font-medium">10 Jun 2021</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 border-r border-gray-100">
          <FaCalendarAlt className="text-green-500" />
          <div>
            <p className="text-sm font-bold text-gray-900">Check out</p>
            <p className="text-xs text-gray-400 font-medium">15 Jun 2021</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6">
          <FaUserFriends className="text-green-500" />
          <div>
            <p className="text-sm font-bold text-gray-900">Rooms for</p>
            <p className="text-xs text-gray-400 font-medium">1 room, 2 guests</p>
          </div>
        </div>

        <button className="bg-[#27ae60] text-white p-5 rounded-full hover:bg-green-700 transition flex items-center gap-2 px-8">
          <FaSearch />
          <span className="font-bold">Search...</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;