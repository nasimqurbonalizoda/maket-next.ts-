import { 
  FaLaptop, FaParking, FaCoffee, FaWifi, 
  FaBolt, FaSwimmingPool, FaDumbbell, FaEllipsisH 
} from 'react-icons/fa';

const facilityList = [
  { id: 1, name: "Private Workspace", icon: <FaLaptop /> },
  { id: 2, name: "Parking Area", icon: <FaParking /> },
  { id: 3, name: "Breakfast", icon: <FaCoffee /> },
  { id: 4, name: "Free Wifi", icon: <FaWifi /> },
  { id: 5, name: "Free Electricity", icon: <FaBolt /> },
  { id: 6, name: "Swimming Pool", icon: <FaSwimmingPool /> },
  { id: 7, name: "Exercise Space", icon: <FaDumbbell /> },
  { id: 8, name: "Other Service", icon: <FaEllipsisH /> },
];

const Facilities = () => {
  return (
    <section className="px-6 md:px-16 py-24 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/3 space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            We do our best facilities provide you
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy.
          </p>
          <button className="bg-[#27ae60] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-green-700 transition-all transform hover:-translate-y-1">
            Contact Now
          </button>
        </div>

        <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {facilityList.map((item) => (
            <div 
              key={item.id} 
              className="flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-[24px] shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="text-3xl text-[#27ae60] mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <span className="text-sm font-semibold text-gray-700 text-center">
                {item.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;