import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import profileImage from '../assets/adityamishra.jpg';
import Tilt from 'react-parallax-tilt';
import { FaTicketAlt } from 'react-icons/fa';

const About = () => {
  return (
    <section
      id='about'
      className='py-4 px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'
    >
      <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
        {/* Left side */}
        <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
          {/* Greeting */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
            Aditya Mishra
          </h2>
          {/* Skills heading with typing effect */}
          <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight'>
            <span className='text-white'>I am a </span>
            <TypeAnimation
              sequence={[
                "Frontend Developer", 2000,
                "UI/UX Designer", 2000,
                "Coder", 2000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h3>
          {/* About me paragraph */}
          <p className='text-base sm:text-lg text-gray-400 mb-10 mt-8 leading-relaxed'>
            Hi, I’m Aditya Mishra, a passionate Frontend Developer skilled in HTML,
            CSS, JavaScript, React, and Tailwind CSS. I love building responsive,
            modern, and user-friendly web interfaces. I focus on writing clean code
            and creating smooth user experiences using the latest frontend technologies.
          </p>
          {/* Resume Button */}
          <a
            href="https://docs.google.com/document/d/1AkxLlh__A7SdCpRjtrzudQ2NgIAusmmNHd9fi5JVUmI/edit?usp=sharing"
            target='_blank'
            rel='noopener noreferrer'
            className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105'
            style={{
              background: 'linear-gradient(90deg, #8245ec , #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #845ec, 0 0 40px #845ec',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right side */}
        <div className='md:w-1/2 flex justify-center md:justify-end'>
          <Tilt
            className='w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full'
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Aditya Mishra"
              className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,60,236,0.5)]'
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
