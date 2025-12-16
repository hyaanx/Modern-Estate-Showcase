import logo from "../assets/logo1.jpg"

function Footer() { 
    return (
      <footer className="container flex justify-between mb-7 max-sm:flex-col">
        <div className="footer-left max-sm:mx-auto max-sm:text-center">
          <div className="logo mb-5">
            <img src={logo} alt="footer-logo" className="w-[120px] max-sm:mx-auto" />
          </div>
          <p className="text-[15px] text-[#8c8b8b]">
            Our vision to make all people <br /> the place to live for them.
          </p>
        </div>

        <div className="footer-right max-sm:mx-auto max-sm:text-center max-sm:mt-10">
          <div className="footer-right-head">
            <h2 className="text-3xl text-[#1f3e72] font-semibold mb-3">
              Information
            </h2>
            <p className="text-[15px] text-[#8c8b8b]">
              145 Rabat, FL 2880, Morocco
            </p>
          </div>
          <div className="footer-right-row flex gap-4 mt-5 *:font-medium *:text-[16px]">
            <span>Property</span>
            <span>Services</span>
            <span>Product</span>
            <span>About Us</span>
          </div>
        </div>
      </footer>
    );
}

export default Footer;