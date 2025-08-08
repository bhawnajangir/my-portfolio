

import linkedin from './linkedin.jpg';
import github from './github.jpg';
import gmail from './gmail.jpg';
import myimg2 from './myimg2.jpg';
import {Link} from 'react-router-dom'
import  Links from './Links';
export default function Main(){


    return(
        <div>
           <div className="px-4 h-auto py-20 bg-black text-white  ">
  <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
    
    {/* Left Side */}
    <div className="space-y-6 text-center lg:text-left max-w-xl">
      <p className="bg-red-400 w-fit px-3 py-1 rounded-md mx-auto lg:mx-0">Bhawna Jangir</p>
      
      <h1 className="text-4xl sm:text-5xl font-bold">HAY! I'M BHAWNA</h1>
      <h1 className="text-4xl sm:text-5xl font-bold text-red-500">I'M A DEVELOPER |</h1>
      
      <p className="pt-4 text-sm sm:text-base">
        Welcome to my webpage, I am a web developer and I have many projects. <br />
        Please visit my portfolio and my accounts to know more about me!
      </p>

      {/* Buttons and Icons */}
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
        <button className="bg-red-600 rounded-2xl px-6 py-2 hover:bg-red-400 transition-transform duration-300 hover:scale-110">
          GET IN TOUCH
        </button>
        
        <a href={Links.linkedin}><img className="h-10 w-10 border-2 rounded-full hover:scale-110 transition-transform duration-300" src={linkedin} alt="LinkedIn" /></a>
        <a href={Links.gmail} title='send me a message'><img className="h-10 w-10 border-2 rounded-full hover:scale-110 transition-transform duration-300" src={gmail} alt="Gmail" /></a>
        <a href={Links.get}><img className="h-10 w-10 border-2 cursor-pointer rounded-full hover:scale-110 transition-transform duration-300" src={github} alt="GitHub" /></a>
      </div>
    </div>

    {/* Right Side Image */}
    <div className="max-w-sm w-full">
      <img
        className="rounded-full mix-darken object-cover w-full aspect-square transition-transform duration-300 hover:scale-105"
        src={myimg2}
        alt="Profile"
      />
    </div>

  </div>
</div>

        </div>
    )
}