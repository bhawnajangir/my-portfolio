// ✅ About.js
function About() {
  return(
  <div>
<div className="bg-black text-white px-6 py-12">
  <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
    
    {/* Left Text Content */}
    <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-red-400 transition-transform duration-300 hover:underline decoration-red-400">About Me!</h1>

      <div className="max-w-xl mx-auto lg:mx-0 space-y-4 text-base sm:text-lg">
        <p>
          Hello! I'm <span className="text-red-400 font-semibold">Bhawna Jangir</span>, a passionate and creative web developer 
          with a strong interest in building beautiful and functional websites. 
          I specialize in technologies like <span className="text-red-400">HTML, CSS, JavaScript, React, and Tailwind CSS</span>.
        </p>
        <p>
          I love transforming ideas into real-world applications. 
          From responsive landing pages to full-stack web apps, 
          I enjoy every part of the development process.
        </p>
        <p>
          Currently, I’m learning advanced React features and constantly working on personal projects 
          to sharpen my skills. My goal is to become a professional front-end developer 
          and contribute to impactful digital experiences.
        </p>
        <p>
          Thank you for visiting my portfolio! Let's connect and create something amazing together.
        </p>
      </div>
    </div>

    {/* Right Image */}
    <div className="lg:w-1/2 flex justify-center">
      <img 
        className="border-4 border-red-400 rounded-xl w-full max-w-sm object-cover"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4mRkMhCu-pfQ1QjfDbb9oJ3cCLtGDJZXjPw&s"
        alt="Profile"
      />
    </div>

  </div>
</div>

  </div>);
}
export default About;
