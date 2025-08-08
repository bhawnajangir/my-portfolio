import linkedin from './linkedin.jpg';
import github from './github.jpg';
import gmail from './gmail.jpg';
import{Link} from 'react-router-dom'
import  Links from './Links';

export default function Footer(){
    return(
        <>
 
     <div className="footer h-auto py-10 px-4 bg-red-400 w-full mt-10 ">
  <div className="text-center flex flex-col items-center gap-6 md:gap-8 max-w-6xl mx-auto">
    
    {/* Logo */}
    <div className="logo text-3xl font-black hover:text-gray-500">
      <span className="text-white">MY</span>PORTFOLIO
    </div>

    {/* Social Icons */}
    <div className="flex flex-wrap justify-center gap-4 text-3xl">
      <Link to={Links.linkedin}><i className="fa-brands fa-linkedin hover:scale-125 transition-transform duration-300"></i></Link>
     <Link to={Links.get}> <i className="fa-brands fa-square-github hover:scale-125 transition-transform duration-300"></i></Link>
      <Link to={Links.gmail}><i className="fa-solid fa-envelope hover:scale-125 transition-transform duration-300"></i></Link>
     
    </div>

    {/* Navigation Links */}
    <ul className="flex flex-col sm:flex-row items-center gap-4 sm:gap-16 ">
      <li className="hover:text-white cursor-pointer">
        <Link to="/Home">Home</Link>
      </li>
      <li className="hover:text-white cursor-pointer">
        <Link to="/about">About</Link>
      </li>
      <li className="hover:text-white cursor-pointer">
        <Link to="/projects">Projects</Link>
      </li>
      <li className="hover:text-white cursor-pointer">
        <Link to="/contact">Contact</Link>
      </li>
    </ul>

  </div>
</div>


        </>
    )
}