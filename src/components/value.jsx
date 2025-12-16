import { valueData } from "./valueData";
import valueImage from "../assets/value.png";

import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
} from "react-accessible-accordion";

function Value() {
  return (
    <div
      className="value container mt-26 flex justify-between gap-2 max-[980px]:flex-col max-[980px]:items-center"
      id="our-value"
    >
      <div className="value-left">
        <div className="image w-[480px] h-[560px] -mt-12 rounded-t-[250px] border-8 border-[#eaeaea] overflow-hidden max-[980px]:w-[350px]  max-[980px]:h-auto  max-[980px]:mb-5 max-[640px]:mt-10">
          <img src={valueImage} alt="" className="w-full h-full" />
        </div>
      </div>
      <div className="value-right w-1/2 max-[980px]:w-full">
        <h2 className="text-[#ffa500] text-[26px] font-semibold">Our Value</h2>
        <h1 className="text-[#1f3e72] text-3xl font-bold my-2">
          Value We Give to You
        </h1>
        <p className="text-[#8c8d8f] text-[15px]">
          We always ready to help by providijng the best services for you.{" "}
          <br /> We beleive a good blace to live can make your life better
        </p>

        <Accordion
          className="accordion mt-8 grid gap-6"
          allowMultipleExpanded={false}
          allowZeroExpanded={true}
          preExpanded={[valueData.data[0].id]}
        >
          {valueData.data.map((item) => (
            <div
              className="card border-[0.8px] border-[#80808024] p-4 rounded cursor-pointer shadow-[0px_23px_21px_-8px_rgba(136,160,255,0.25)]"
              key={item.id}
            >
              <AccordionItem uuid={item.id}>
                <AccordionItemHeading>
                  <AccordionItemButton className="flex justify-between items-center w-full">
                    {/* يسار */}
                    <span>
                      <i
                        className={`${item.icon} flex! justify-center text-[#4066ff] bg-[#eeeeff] px-4 py-2 rounded`}
                        aria-hidden="true"
                      ></i>
                    </span>
                    <span className="font-bold text-[#1f3e72]">
                      {item.title}
                    </span>

                    {/* يمين */}
                    <i
                      className="fa-solid fa-angle-down  flex! justify-center text-[#4066ff] bg-[#eeeeff] px-4 py-2 rounded"
                      aria-hidden="true"
                    ></i>
                  </AccordionItemButton>
                </AccordionItemHeading>

                <AccordionItemPanel className="card-row mt-8">
                  <p className="text-[#8c8d8f] text-[15px]">
                    {item.description}
                  </p>
                </AccordionItemPanel>
              </AccordionItem>
            </div>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

export default Value;
