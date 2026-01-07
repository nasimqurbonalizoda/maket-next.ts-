"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqData = [
  { 
    id: 1, 
    question: "How Far Is Nearest Bus Station?", 
    answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy." 
  },
  { 
    id: 2, 
    question: "Why this project is better than others?", 
    answer: "This project provides unique facilities and high-quality services compared to others in the same price range." 
  },
  { 
    id: 3, 
    question: "Estimated time of completion?", 
    answer: "We expect to complete all phases of the project within the next 12 months." 
  }
];

export default function Faq() {
    const [activeId, setActiveId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="py-20 bg-white">
      <div className="flex flex-col md:flex-row gap-12">
        
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Frequently Asked <br /> Questions
          </h2>
          <p className="mt-4 text-gray-500">
            You can block messages 7 days a week from 6 am to 11 pm, including public holidays.
          </p>
        </div>

        <div className="md:w-2/3 space-y-4">
          {faqData.map((item) => (
            <div 
              key={item.id} 
              className="border border-gray-100 rounded-[24px] overflow-hidden transition-all"
            >
              <button 
                onClick={() => toggleFaq(item.id)}
                className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition"
              >
                <span className={`font-bold text-lg ${activeId === item.id ? 'text-gray-900' : 'text-gray-700'}`}>
                  {item.question}
                </span>
                <span className="text-gray-400">
                  {activeId === item.id ? <FaMinus className="text-green-500" /> : <FaPlus />}
                </span>
              </button>
              
              {activeId === item.id && (
                <div className="px-6 pb-6 text-gray-500 leading-relaxed animate-in fade-in slide-in-from-top-2">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}