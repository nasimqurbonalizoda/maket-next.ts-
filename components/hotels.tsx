import { FaStar } from 'react-icons/fa';

const hotelData = [
    {
        id: 1,
        image: "../image (1).png",
        location: "London NW8 7JT England",
        name: "Danubius Hotel Regents Park",
        price: "$200 Par Night",
        rating: 4.8
    },
    {
        id: 2,
        image: "../image (2).png",
        location: "London NW8 7JT England",
        name: "The Resident Soho",
        price: "$200 Par Night",
        rating: 4.8
    },
    {
        id: 3,
        image: "../image (3).png",
        location: "London NW8 7JT England",
        name: "London Bridge Hotel",
        price: "$200 Par Night",
        rating: 4.8
    }
];

const Hotels = () => {
    return (
        <section className="px-6 md:px-16 py-24 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Our most popular Hotels</h2>
                        <p className="text-gray-500 max-w-md">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </p>
                    </div>
                    <button className="bg-green-50 text-green-600 px-6 py-2 rounded-full font-medium hover:bg-green-100 transition">
                        View All
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {hotelData.map((hotel) => (
                        <div key={hotel.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-50">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-6 space-y-3">
                                <p className="text-green-500 text-xs font-semibold uppercase tracking-wider">
                                    {hotel.location}
                                </p>
                                <h3 className="text-xl font-bold text-gray-900">
                                    {hotel.name}
                                </h3>
                                <div className="flex items-center justify-between pt-2">
                                    <p className="text-gray-900 font-bold">{hotel.price}</p>
                                    <div className="flex items-center gap-1">
                                        <FaStar className="text-red-400 text-sm" />
                                        <FaStar className="text-red-400 text-sm" />
                                        <FaStar className="text-red-400 text-sm" />
                                        <FaStar className="text-red-400 text-sm" />
                                        <span className="text-gray-400 text-sm ml-1">{hotel.rating}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hotels;