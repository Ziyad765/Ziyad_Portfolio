import React from 'react';
import '../App.css';
import {services} from '../constants';
import ButtonLink from './ButtonLink';
import Footer from './Footer';
import ziyad from '../assets/ziyad.jpg';

const ServiceCard = ({ service }) => (
  <div className='sm:w-[250px] w-full'>
    <div className='w-full green-pink-gradient p-[1px] rounded-[20px]'>
      <div
        className='rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
        style={{ background: '#151030' }}>
        <img
          src={service.icon}
          alt='some_icon'
          className='w-16 h-16 object-contain'
        />
        <h3 className='text-white text-[20px] font-bold text-center'>
          {service.title}
        </h3>
      </div>
    </div>
  </div>
);

const About = () => {
  return (
    <div>
      <div className='bg-gradient-to-b from-black to-[#0a0a1a] min-h-screen text-white sm:flex sm:justify-around about py-12 mt-8 overflow-x-hidden' id='about'>
        <div className='flex flex-col justify-around max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <h2 className='text-4xl sm:text-5xl font-extrabold mt-2 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text'>Hello World!</h2>
            <div className='flex justify-center mt-8 mb-8'>
              <div className='relative'>
                <div className='absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt'></div>
                <img 
                  src={ziyad}
                  alt='Ziyad Ahammed'
                  className='relative rounded-full w-40 h-40 sm:w-48 sm:h-48 object-cover ring-4 ring-purple-500 hover:ring-blue-500 transition-all duration-300'
                />
              </div>
            </div>
            
            <div className='space-y-6 max-w-3xl mx-auto text-left px-6'>
              <div className='relative'>
                <p className='text-lg sm:text-xl text-gray-300 leading-relaxed'>
                  <span className='text-4xl font-bold text-purple-500 mr-2 inline-block'>H</span>
                  <span className='inline'>ey there! I'm Ziyad, a tech enthusiast who believes that the best technology feels like magic but works like science. At Government Engineering College Kozhikode, I'm turning my fascination with AI and robotics into reality.</span>
                </p>
              </div>
              <p className='text-lg sm:text-xl text-gray-300 leading-relaxed pl-1'>
                Think of me as someone who loves teaching robots to understand humans better. Whether it's creating an AI companion that can chat with you or building apps that make people smile, I'm all about making technology feel more human and helpful.
              </p>
              <p className='text-lg sm:text-xl text-gray-300 leading-relaxed pl-1'>
                These days, you'll catch me geeking out over robotics at STEM-Xpert, bringing together fellow tech lovers at IEEE Computer Society events, or brainstorming ways to make tomorrow's tech more accessible and fun. Because at the end of the day, technology should bring us closer, not set us apart.
              </p>
            </div>

            {/* Social Links */}
            <div className='flex justify-center mt-10 gap-6'>
              <a
                href='https://www.linkedin.com/in/ziyad-ahammed/'
                target='_blank'
                rel='noopener noreferrer'
                className='group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium transition duration-300 ease-out border-2 border-purple-500 rounded-lg shadow-md text-purple-500 hover:text-white'>
                <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </span>
                <span className="absolute flex items-center justify-center w-full h-full text-purple-500 transition-all duration-300 transform group-hover:translate-x-full ease">LinkedIn</span>
                <span className="relative invisible">LinkedIn</span>
              </a>
              <a
                href='https://github.com/Ziyad765'
                target='_blank'
                rel='noopener noreferrer'
                className='group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium transition duration-300 ease-out border-2 border-blue-500 rounded-lg shadow-md text-blue-500 hover:text-white'>
                <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-blue-500 group-hover:translate-x-0 ease">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </span>
                <span className="absolute flex items-center justify-center w-full h-full text-blue-500 transition-all duration-300 transform group-hover:translate-x-full ease">GitHub</span>
                <span className="relative invisible">GitHub</span>
              </a>
              <a
                href='https://drive.google.com/file/d/1SBr8_P757I71E80xx5ZjfJug23iOjYLX/view?usp=sharing'
                target='_blank'
                rel='noopener noreferrer'
                className='group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium transition duration-300 ease-out border-2 border-green-500 rounded-lg shadow-md text-green-500 hover:text-white'>
                <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-green-500 group-hover:translate-x-0 ease">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                </span>
                <span className="absolute flex items-center justify-center w-full h-full text-green-500 transition-all duration-300 transform group-hover:translate-x-full ease">Resume</span>
                <span className="relative invisible">Resume</span>
              </a>
            </div>
            
            {/* <ButtonLink
              url='https://drive.google.com/file/d/1SBr8_P757I71E80xx5ZjfJug23iOjYLX/view?usp=sharing'
              text='View Resume →'
              padding={`p-3`}
            /> */}


          </div>
          <div className='mt-20 flex justify-center flex-wrap gap-7'>
            {services.map((service) => (
              <ServiceCard service={service} key={service.title} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default About;
