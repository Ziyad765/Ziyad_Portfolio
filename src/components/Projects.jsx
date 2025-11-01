
import React from "react";

import eniac from '../assets/eniac.jpg'
import PostCare from '../assets/PostCare.png'

import copeople from '../assets/copeople.png'
import Footer from './Footer'

const ProjectCard = ({ image, title, description, git, technologies }) => {
    return (
        <div className="max-w-sm sm:max-w-sm md:max-w-sm bg-gray-900 border border-neutral-100 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            {title=='PostCare' && <a href="#">
                <img className="w-full rounded-t-lg h-auto object-cover " src={PostCare} alt="" />
            </a>}
            {title=='Eniac' && <a href="#">
                <img className="w-full rounded-t-lg h-auto object-cover " src={eniac} alt="" />
            </a>}
            <div className="p-4 sm:p-6">
                <a href="#">
                    <h5 className="text-2xl sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-pink-500">{title}</h5>
                </a>
                <p className="font-normal text-sm sm:text-base md:text-lg text-gray-300 dark:text-gray-400">{description}</p>
            </div>
            <div className='m-2 sm:m-4 lg:m-6 flex justify-between'>
                <div className='flex flex-wrap gap-2 pl-2'>
                    {technologies.map((tag, index) => (
                        <p
                            key={`${index}-${tag}`}
                            className='text-[14px] text-blue-500'
                        >
                            #{tag}
                        </p>
                    ))}
                </div>
                <a href={git} className="text-red-300 border border-gray-200 rounded-lg shadow p-1 sm:p-2 lg:p-3 hover:text-green-500 duration-300">Linkedin</a>
            </div>
        </div>
    );
};
  
const Projects = () => {
    return (
        <div className="bg-black">
            <div className="flex flex-wrap gap-7 justify-center items-center m-12 p-12">
                {project.map((item, index) => (
                    <ProjectCard
                        key={index}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        links={item.links}
                        git={item.git}
                        technologies={item.technologies}
                    />
                ))}
            </div>
            <Footer/>
        </div>
    );
}


export const project = [
    {
        title: 'AI-Powered Presentation System',
        description: 'Developed a real-time, gesture-driven web app to reduce presenter cognitive load and anxiety. Features include Vision-Language Model for semantic analysis, real-time hand tracking with MediaPipe, and browser-based keyword spotting for content tracking.',
        image: {eniac},
        git: 'https://github.com/Ziyad765',
        technologies: ['VLM', 'MediaPipe', 'Real-time Processing', 'Gesture Recognition', 'Speech Analysis']
    },
    {
        title: 'ENIAC',
        description: 'An AI-powered robot using Raspberry Pi 4B and Python that can engage in natural conversations. Integrated speech recognition, text-to-speech, and natural language processing for interactive communication. Successfully showcased at UDYAMA 1.0.',
        image: {eniac},
        git: 'https://github.com/Ziyad765/ENIAC',
        technologies: ['Raspberry Pi', 'Python', 'AI', 'Speech Recognition', 'NLP']
    },
    {
        title: 'MoodBot',
        description: 'Created an AI chatbot that detects users\' emotions through facial recognition and responds with appropriate humor. Implemented real-time emotion detection using OpenCV and FER, with speech capabilities.',
        image: {copeople},
        git: 'https://github.com/Ziyad765/MoodBot',
        technologies: ['OpenCV', 'FER', 'AI', 'Python', 'Tkinter']
    },
    {
        title: 'Smart Commerce Platform',
        description: 'AI-powered commerce platform that optimizes pricing in real-time and predicts stock needs. Used XGBoost algorithms to forecast demand, reducing inventory mismanagement by 25%. Won special mention award at PiHack 2.0.',
        image: {copeople},
        git: 'https://github.com/Ziyad765/RAPID_CODERS_PIHACK',
        technologies: ['XGBoost', 'AI', 'Machine Learning', 'Data Analysis']
    },
    {
        title: 'PostCare',
        description: 'A supportive application for new mothers dealing with postpartum depression. Built with HTML, CSS, Node.js, and Socket.io. Reached finals at WIEHACK 4.0. Focused on creating an empathetic user experience.',
        image: {copeople},
        git: 'https://github.com/Ziyad765/85_NAAZ',
        technologies: ['HTML', 'CSS', 'Node.js', 'Socket.io', 'Mental Health']
    },
    {
        title: 'Eventify',
        description: 'Event discovery and ticketing platform with personalized AI recommendations. Features include ticket sales tracking, social networking, and gamification for enhanced user engagement.',
        image: {copeople},
        git: 'https://github.com/Ziyad765/Eventify',
        technologies: ['React.js', 'Firebase', 'MongoDB', 'Node.js']
    }
]

export default Projects