import React, { useState } from 'react';
import { aboutTabs, aboutImage } from '../lib/about';

const About = ({ id }) => {
  const [activeTab, setActiveTab] = useState('siapa');

  const tabClasses = (tab) =>
    `px-4 py-2 rounded font-semibold transition-all duration-200 ${activeTab === tab
      ? 'bg-[#16182f] text-white'
      : 'bg-gray-100 text-black hover:bg-blue-500'
    }`;


  return (
    <section id={id} className="w-full flex flex-col md:flex-row justify-center items-center py-10 gap-10">
      {/* Left Image */}
      <div className="w-full md:w-1/2">
        <img
            src='/assets/about.png'
            alt="Hero Image"
            className="w-[550px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s"
            loading="lazy"
          />
      </div>

      {/* Right Content */}
      <div className="w-full md:w-1/2 rounded-lg">
        <h3 className='text-md font-normal text-[#16182f]'>Tentang Kami</h3>

        <h2 className="text-xl md:text-3xl font-bold mb-4">
          {aboutTabs[activeTab].title}
        </h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          <button className={tabClasses('siapa')} onClick={() => setActiveTab('siapa')}>
            Siapa Kami?
          </button>
          <button className={tabClasses('visi')} onClick={() => setActiveTab('visi')}>
            Visi
          </button>
          <button className={tabClasses('misi')} onClick={() => setActiveTab('misi')}>
            Misi
          </button>
        </div>

        {/* Description */}
        {Array.isArray(aboutTabs[activeTab].content) ? (
          <ul className="list-disc ml-5 text-gray-700 mb-6 space-y-2">
            {aboutTabs[activeTab].content.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-700 mb-6">{aboutTabs[activeTab].content}</p>
        )}

        {/* CTA Button */}
        {/* <button className="bg-[#16182f] text-white font-bold px-4 py-3 rounded hover:bg-[#00355C] transition">
          {aboutTabs[activeTab].button}
        </button> */}
      </div>
    </section>
  )
}

export default About