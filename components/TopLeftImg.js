import Image from "next/image";
// TOPLEFTIMG FUNCTION
const TopLeftImg = () => {
  return (
    <div className="absolute left-0 top-0 pointer-events-none mix-blend-color-dodge z-10 opacity-50 w-[160px] sm:w-[200px] xl:w-[400px]">
      <Image src="/top-left-img.png" width={400} height={400} alt="" priority />
    </div>
  );
};

export default TopLeftImg;
