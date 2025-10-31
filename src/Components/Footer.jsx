import React from 'react'
import { FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => {

  // Smooth Scroll Function
  const handleScroll = (sectionId) => {
    const section = document. getElementById (sectionId);
    if(section) {
      section.scrollIntoView({behavior:"smooth"});
    }
  };
  return (
    <footer className='text-white py-8 px-[12vw] md:px-[17vw] lg:px-[20vw]
    '>
      <div className='container mx-auto text-center'>
        <h2 className='text-xl font-semibold text-purple-500'>
          Aditya Mishra

        </h2>
        {/* Navigation  link*/}
        <nav className='flex flex-wrap justify-center space-x-4 sm:space-x-4 mt-4'>
          {[
            {name:"About",id:"about"},
            {name:"Skills",id:"skills"},
            {name:"Experience",id:"experience"},
            {name:"Projects",id:"work"},
            {name:"Education",id:"education"},
          ].map((item, index) =>(
            <button 
            key={index}
            onClick={() => handleScroll(item.id)}
            className='hover:text-purple-500 text-white text-sm sm:text-base my-1 '>
              {item.name}

            </button>
          ))}

        </nav>
        {/* Social Media Icons */}
        <div
        className='flex flex-wrap justify-center space-x-4 mt-6'>
          {[
            {icon: <FaLinkedin/>, link: "https://www.linkedin.com/in/aditya-mishra-102214310"},
            {icon: <FaInstagram />, link:"https://www.instagram.com/adityami5hra"},

          ].map((item, index ) =>(
            <a
            key={index} 
            href={item.link}
            target ='_blank'
            rel = 'noopener noreferrer'
            className='text-xl hover:text-purple-500 transition-transform transform hover:scale-110'>
              {item.icon}
            </a>
          ))}

        </div>

        {/* Copyright line */}
        <p className='text-sm text-gray-400 mt-6'>
          © 2025 Aditya Mishra. All rights reserved.
        </p>


      </div>

    </footer>
  )
}

export default Footer
