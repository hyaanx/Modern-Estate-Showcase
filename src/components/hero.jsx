import heroImage from "../assets/hero-image.png";
import CountUp from "react-countup";

function Hero() {
  return (
    <div className="hero-wrapper container mt-[100px] flex justify-between max-[980px]:flex-col max-[980px]:items-center gap-10 mx-auto">
      <div className="hero-info grid gap-10 max-w-[420px] w-full">
        <div className="hero-title text-white  relative">
          <h1 className=" relative text-[3.8rem] leading-[1.2] font-semibold z-10 max-sm:text-[3rem] ">
            Discover <br /> Most Suitable <br /> Property
          </h1>
          <div className="orange-sircle absolute top-[-15px] right-[130px] bg-linear-to-l from-[#ffb978] to-[#ff922d] w-[60px] h-[60px] rounded-full max-sm:w-12 max-sm:h-12 max-sm:right-[200px]"></div>
        </div>
        <div className="hero-paragraph ">
          <p className="text-[#8c8b8b] text-[14px] leading-[1.6] max-sm:text-[13px]">
            Find a variety of properties that suit you very easilty <br />{" "}
            Forget all difficulties in finding a residence for you
          </p>
        </div>
        <div className="hero-input relative ">
          <input
            type="text"
            className="px-10 py-4 rounded-md bg-white outline-none w-[400px] text-[14px] border-3 border-[#cdcdcd] max-sm:w-full"
          />
          <i className="fa-solid fa-location-dot absolute text-[#4066ff] text-2xl left-3.5 top-1/2 -translate-y-1/2"></i>
          <button className="blue-button absolute right-8 top-1/2 -translate-y-1/2 cursor-pointer">
            Search
          </button>
        </div>
        <div className="stats-section  mb-10">
          <div className="stats flex justify-between max-sm:flex-wrap max-sm:gap-6 max-sm:justify-center">
            <div className="stat text-white">
              <span className=" text-3xl block text-center">
                <CountUp start={8800} end={9000} duration={4} />
                <i className="fa-solid fa-plus text-[19px] font-semibold text-[#ffa500] relative -top-1 ml-[5px]"></i>
              </span>
              <span className="text-[15px] text-[#8c8b8b]">
                Premium Product
              </span>
            </div>
            <div className="stat text-white">
              <span className=" text-3xl block text-center">
                <CountUp start={1950} end={2000} duration={4} />
                <i className="fa-solid fa-plus text-[19px] font-semibold text-[#ffa500] relative -top-1 ml-[5px]"></i>
              </span>
              <span className="text-[15px] text-[#8c8b8b]">Happy Customer</span>
            </div>
            <div className="stat text-white">
              <span className=" text-3xl block text-center">
                <CountUp end={28} />
                <i className="fa-solid fa-plus text-[19px] font-semibold text-[#ffa500] relative -top-1 ml-[5px]"></i>
              </span>
              <span className="text-[15px] text-[#8c8b8b]">Awards Winning</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-image w-[480px] h-[560px] -mt-12 rounded-t-[250px] border-8 border-[#302e2d] overflow-hidden max-[980px]:w-[350px] max-[980px]:h-auto max-[980px]:mb-5">
        <img src={heroImage} alt="Hero Image" className="w-full h-full" />
      </div>
    </div>
  );
}

export default Hero;
