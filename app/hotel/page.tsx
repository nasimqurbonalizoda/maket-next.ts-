import AboutUs from '@/components/aboutUs';
import Faq from '@/components/faq';
import History from '@/components/history';
import Hotels from '@/components/hotels';
import Location from '@/components/location';
import { FaStar, FaRegStar, FaMapMarkerAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function HotelDetailPage() {
    return (
        <main className="min-h-screen bg-white pb-20">
            <div className="max-w-7xl mx-auto px-6 md:px-16 pt-10">

                <div className="flex flex-col lg:flex-row gap-12">

                    <div className="lg:w-1/2 space-y-6">
                        <div className="relative rounded-[40px] overflow-hidden shadow-lg group">
                            <img
                                src="../../image (5).png"
                                alt="Main Hotel"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-3xl shadow-xl flex items-center gap-4 border border-gray-50">
                                <img src="/user.jpg" className="w-12 h-12 rounded-full border-2 border-green-500" alt="Milan" />
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Milan Jack</p>
                                    <p className="text-gray-400 text-xs text-nowrap">Home Seller, USA</p>
                                    <div className="flex text-yellow-400 text-[10px] mt-1">
                                        <FaStar /><FaStar /><FaStar /><FaStar /><span className="text-gray-400 ml-1">4.9 Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div className={`rounded-2xl overflow-hidden h-24 cursor-pointer border-2 `}>
                                <img src={`../../Mask group (1).png`} className="w-full h-full object-cover" />
                            </div>
                            <div className={`rounded-2xl overflow-hidden h-24 cursor-pointer border-2 `}>
                                <img src={`../../Mask group (1).png`} className="w-full h-full object-cover" />
                            </div>
                            <div className={`rounded-2xl overflow-hidden h-24 cursor-pointer border-2 `}>
                                <img src={`../../Mask group (1).png`} className="w-full h-full object-cover" />
                            </div>
                        </div>
                        
                    </div>

                    <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-[#27ae60] font-semibold">
                                <FaMapMarkerAlt />
                                <span className="text-sm tracking-wide">LONDON NW8 7JT ENGLAND</span>
                            </div>
                            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
                                Danubius Hotel <br /> Regents Park
                            </h1>
                            <div className="flex items-center gap-2">
                                <div className="flex text-red-500">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar />
                                </div>
                                <span className="text-gray-400 font-medium">4.8 Rating</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="text-3xl font-bold text-gray-900">$200 <span className="text-lg text-gray-400 font-normal">Per Night</span></p>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                            </p>
                        </div>

                        <button className="bg-[#27ae60] text-white w-full md:w-max px-16 py-5 rounded-3xl font-bold text-xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all active:scale-95">
                            To Book Now
                        </button>
                    </div>
                </div>

                <div className="mt-32">
                    <Hotels />
                    <History />
                    <Faq />
                    <AboutUs/>
                    <Location/>
                </div>

            </div>
        </main>
    );
}