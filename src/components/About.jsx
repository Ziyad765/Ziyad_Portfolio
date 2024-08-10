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
      <div className='bg-black h-full w-full text-white sm:flex sm:justify-around about py-12 mt-8 overflow-x-hidden' id='about'>
        <div className='flex flex-col justify-around'>
          <div className='sm:px-16 px-2'>
            <h2 className='text-4xl sm:text-5xl font-extrabold mt-2'>Introduction</h2>
            <div className='flex justify-center mt-6'>
              <img 
                src={ziyad}
                alt='Ziyad Ahammed'
                className='rounded-full w-40 h-40 sm:w-48 sm:h-48 object-cover'
              />
            </div>
            <p className='mt-3 mb-6 text-[17px] max-w-3xl leading-[30px]'>
              👨‍💻 Hi, I'm Ziyad Ahammed, a Computer Science and Design Engineering aspirant at Government Engineering College Kozhikode 🎓  
              <a className='text-green-300 hover:text-green-500 duration-300' href='https://www.linkedin.com/in/ziyad-ahammed-12995b212/' target='_blank'>Software developer</a> learning mern.
              <br />
              ✍️ Beyond coding, I am a photographer  
              <a className='text-purple-300 hover:text-purple-400 duration-300' href="https://www.instagram.com/ziyad_jpg/" target='_blank'>Medium</a>, where I share my life.
              On a different note, I'm also into photography📸. It's not just a hobby; I see it as a way to capture moments🌟📷, tell stories.
            </p>

            {/* LinkedIn and GitHub tiles */}
            <div className='flex justify-center mt-6 gap-4'>
              <a
                href='https://www.linkedin.com/in/ziyad-ahammed-12995b212/'
                target='_blank'
                rel='noopener noreferrer'
                className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-center w-36'>
                LinkedIn
              </a>
              <a
                href='https://github.com/Ziyad765'
                target='_blank'
                rel='noopener noreferrer'
                className='bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-lg text-center w-36'>
                GitHub
              </a>
              <a
                href='https://drive.google.com/file/d/1SBr8_P757I71E80xx5ZjfJug23iOjYLX/view?usp=sharing'
                target='_blank'
                rel='noopener noreferrer'
                className='bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded-lg text-center w-36'>
                Resume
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
