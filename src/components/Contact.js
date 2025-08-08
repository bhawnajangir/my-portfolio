// ✅ Contact.js
import  Links from './Links';
function Contact() {
  return(
    <>
    <div className="bg-black text-white px-6 py-12  ">
  <div className="max-w-2xl mx-auto text-center space-y-6">
    
    <h2 className="text-4xl font-bold text-red-400 transition-transform duration-300 hover:underline decoration-red-400">Contact Me</h2>
    
    <p className="text-lg">
      Have a project in mind? Want to collaborate or just say hello?
      <br />
      I'd love to connect with you!
    </p>

    {/* Contact Buttons or Links */}
    <div className="flex justify-center gap-6 flex-wrap">

      <a 
        href={Links.gmail}
        className="bg-red-500 px-5 py-2 rounded-md hover:bg-red-400 transition"
        target="_blank" rel="noopener noreferrer"
      >
        Email Me
      </a>

      <a 
        href={Links.linkedin}
        className="border border-white px-5 py-2 rounded-md hover:bg-white hover:text-black transition"
        target="_blank" rel="noopener noreferrer"
      >
        LinkedIn
      </a>

      <a 
        href={Links.get}
        className="border border-white px-5 py-2 rounded-md hover:bg-white hover:text-black transition"
        target="_blank" rel="noopener noreferrer"
      >
        GitHub
      </a>

    </div>

  </div>
</div>
<div className="w-full h-96 overflow-hidden">
  <img
    className="w-full h-full bg-center object-cover"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjy7tSiCdkGwhuPGHi20EbxVNaAZOiZrTajA&s"
    alt="Fitted Image"
  />
</div>

    </>
  )
}
export default Contact;
