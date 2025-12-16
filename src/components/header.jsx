import Logo from "../assets/logo.png";
import { useState, useEffect } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`header ${scrollY > 140 ? "header-scrolled" : ""}`}
      onClick={() => setIsMenuOpen(!isMenuOpen)}
    >
      <div className="h-container flex relative justify-between items-center w-[90%] max-w-[1220px] mx-auto  py-4">
        <div className="h-logo">
          <img src={Logo} alt="Logo" className="w-[120px]" />
        </div>

        <div className="h-menu text-[#ffffffc7]">
          <div
            className="nav icon *:hover:text-white *:transition *:duration-300 *:ease-linear cursor-pointer hidden max-[980px]:block"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fa-solid fa-bars text-3xl "></i>
          </div>
          <ul
            className={`flex transition-linear gap-6 items-center min-[980px]:*:hover:text-white *:transition *:duration-300 *:ease-linear *:text-[17px] max-[980px]:flex max-[980px]:mt-5 max-[980px]:flex-col max-[980px]:absolute max-[980px]:bg-white max-[980px]:text-black max-[980px]:p-[30px_40px_15px] max-[980px]:rounded-lg max-[980px]:font-semibold max-[980px]:z-99 ${
              isMenuOpen
                ? "max-[980px]:-translate-x-[125px]"
                : "max-[980px]:translate-x-96"
            }`}
          >
            <li>
              <a href="#residencies">Residencies</a>
            </li>
            <li>
              <a href="#our-value">Our Value</a>
            </li>
            <li>
              <a href="#contact">Contact US</a>
            </li>
            <li>
              <a href="#get-started">Get Started</a>
            </li>
            <li className="blue-button max-[980px]:w-full max-[980px]:text-center">
              <a href="mailto:hyanx22@gmail.com">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;
