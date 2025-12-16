function GetStarted() {
  return (
    <div
      className="get-started grid gap-7 my-18 container bg-[#4161df] border-7 border-[#5d77d6] rounded-md"
      id="get-started"
    >
      <h2 className="text-2xl text-white font-semibold text-center mt-7">
        Get started with Hyanx
      </h2>
      <p className="text-[#b1bef1] text-[15px] text-center">
        Subscribe and find super attractive price quotes from us. <br /> Find
        your residence soon
      </p>
      <button className="bg-[#5a73d7] text-white mx-auto mb-7 text-[15px] border-[2.5px] rounded-2xl cursor-pointer border-white py-2.5 px-6 transition-linear hover:scale-[1.05]">
        Get Started
      </button>
    </div>
  );
}

export default GetStarted;