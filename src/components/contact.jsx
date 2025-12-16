import contactImage from "../assets/contact.jpg";
import { contactData } from "./contactData";
function Contact() {
  return (
    <div className="contact container mt-26 flex justify-between gap-2 max-[1070px]:flex-col max-[1070px]:items-center" id="contact">
      <div className="contact-left">
        <h2 className="text-[#ffa500] text-[26px] font-semibold">
          Our Contact Us
        </h2>
        <h1 className="text-[#1f3e72] text-3xl font-bold my-2">
          Easy to contact us
        </h1>

        <p className="text-[#8c8d8f] text-[15px]">
          We always ready to help by providijng the best services for you. We
          beleive a good blace to live can make your life better
        </p>
        <div className="our-contact lg:columns-2 gap-7  mt-8">
          {contactData.data.map((item) => (
            <div
              key={item.id}
              className="box grid gap-4 mb-5 border-[0.8px] border-[#80808024] p-4 rounded transition-linear hover:scale-[1.1] hover:shadow-[0px_23px_21px_-8px_rgba(136,160,255,0.25)] max-lg:w-[85%] max-lg:mx-auto"
            >
              <div className="box-head flex gap-8">
                <i
                  className={`${item.icon}  flex! justify-center text-[#4066ff] text-2xl bg-[#eeeeff] px-6 py-3 rounded`}
                ></i>
                <div>
                  <h2 className="text-[1.1rem] font-semibold">{item.title}</h2>
                  <span className="text-[15px] text-[#8c8b8b]">
                    {item.info}
                  </span>
                </div>
              </div>
              <div className="box-row">
                <span className="flex text-[#4066ff] bg-[#eeeeff] py-2 rounded justify-center font-semibold w-full cursor-pointer transition-linear hover:scale-[0.9] hover:bg-[#2f50d4] hover:text-white  ">
                  {item.act}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="contact-right">
        <div className="image min-[1070px]:float-right w-[480px] h-[560px] -mt-12 rounded-t-[250px] border-8 border-[#eaeaea] overflow-hidden max-[1070px]:w-[350px] max-[1070px]:h-auto max-[1070px]:mt-8 max-[1080px]:mx-auto ">
          <img
            src={contactImage}
            alt="contact-img"
            className="w-full h-full max-[1070px]:min-h-[434px]"
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;
