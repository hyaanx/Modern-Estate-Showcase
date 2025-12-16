import image1 from "../assets/equinix.png"
import image2 from "../assets/realty.png"
import image3 from "../assets/tower.png"
import image4 from "../assets/prologis.png"

function Companies() { 
    return (
      <div className="companies container  mt-10 grid items-center grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-10 mx-auto">
        <div className="image w-[150px] mx-auto">
          <img src={image1} alt="equinix" className="w-full" />
        </div>
        <div className="image w-[150px] mx-auto">
          <img src={image2} alt="realty" className="w-full" />
        </div>
        <div className="image w-[150px] mx-auto">
          <img src={image3} alt="tower" className="w-full" />
        </div>
        <div className="image w-[150px] mx-auto">
          <img src={image4} alt="prologis" className="w-full" />
        </div>
      </div>
    );
}

export default Companies;