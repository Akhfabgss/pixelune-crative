import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <div className="Navbar sticky top-0 z-50 w-11/12 md:w-full bg-white rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.2)] flex items-center justify-between py-3 px-4 mx-auto mt-5">

      {/* Logo */}
      <div className="logo">
        <img src="/assets/logo/Logo-Pixelune-2.png" alt="Logo" className="w-14 h-auto md:w-22 md:h-auto p-2" />
      </div>

      {/* Hamburger Button (Mobile Only) */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          <i className="ri-menu-line text-2xl"></i>
        </button>
      </div>

      {/* Menu Items */}
      <ul className={`menu absolute mt-2 md:mt-0 top-full left-0 w-full bg-white flex-col gap-4 items-center py-4 shadow-md rounded-b-2xl transition-all duration-300 md:static md:flex md:flex-row md:gap-3 xl:gap-10 md:shadow-none md:py-0 md:w-auto ${isOpen ? "flex" : "hidden"}`}>
        {[
          { name: "Home", id: "home" },
          { name: "About", id: "about" },
          { name: "Partner", id: "partner" },
          { name: "Service", id: "service" },
          { name: "Reason", id: "reason" },
        ].map((item, index) => (
          <li key={index}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleScroll(e, item.id)}
              className="md:text-sm lg:text-lg font-medium block hover:text-[#16182f] cursor-pointer"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Call Button (Hidden in mobile if menu open, to keep clean layout) */}
      <div className={`hidden md:block`}>
        <a
          href="tel:08123456789"
          className="inline-flex items-center px-4 py-2 border border-[#16182f] rounded-full text-[#16182f] hover:bg-[#16182f] hover:text-white transition"
        >
          <i className="ri-phone-line mr-2"></i>
          Call Us
        </a>
      </div>
    </div>
  );
};

export default Navbar;
