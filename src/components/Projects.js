// ✅ Projects.js
function Projects() {
  return (
    <>
    <div className="bg-black text-white pb-36">
  <h1 className="text-center text-5xl transition-transform duration-300 hover:underline decoration-red-400">
    My Projects
  </h1>

  <div className="flex flex-wrap justify-center gap-11 p-4 mt-11 ">
    {/* Card 1 */}
    <div className="border-2 border-gray-600 rounded-lg p-6 transition-transform duration-300 hover:scale-105 space-y-5 w-full sm:w-72 text-center">
      <h1 className="text-3xl text-red-400">Netflix-Clone</h1>
      <p>Using Html,Css</p>
      <a href="https://novaflixzone.netlify.app/"><img className="w-52 mx-auto" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMn7yUrs2Eu9kAzdfBPmRvg0WE4p7UCNCSWw&s" alt="netflix image" /></a>
      <p>
        this is only for desktop not responsive
 
      </p>
    </div>

    {/* Card 2 */}
    <div className="border-2 border-gray-600 rounded-lg p-6 transition-transform duration-300 hover:scale-105 space-y-5 w-full sm:w-72 text-center">
      <h1 className="text-3xl text-red-400">Calculator</h1>
      <p>Using Html,Css,Js</p>
      
     <a href="https://cal-calculator-cal.netlify.app/"> <img className="w-52 mx-auto" src="https://codeconvey.com/wp-content/uploads/2023/05/css-calculator.png" alt=" calculator image" /></a>
     this is only for desktop not responsive
 
    </div>

    {/* Card 3 */}
    <div className="border-2 border-gray-600 rounded-lg p-6 transition-transform duration-300 hover:scale-105 space-y-5 w-full sm:w-72 text-center">
      <h1 className="text-3xl text-red-400">Currency-Con</h1>

      <p>
        using React,Tailwind-Css
      </p>
      <br />
      <a href="https://currency-converter-bhawna.netlify.app/"><img className="w-52 mx-auto" src="https://media.istockphoto.com/id/483424683/photo/euro-and-dollar-symbol-eur-usd-pair.jpg?s=612x612&w=0&k=20&c=sxpJ59whk1IQbv2O22UE0zYEmZ9zZA76-iJBsrsAa_I=" alt="currency-convert image" /></a>
    </div>
  </div>
</div>

    </>
  )
}
export default Projects;
