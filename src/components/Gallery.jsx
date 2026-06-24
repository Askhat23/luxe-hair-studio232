import modernLuxuryInterior from '../assets/modernLuxuryInterior.jpg';
import elegantUpdo from '../assets/elegantUpdo.png';
import balayageWaves from '../assets/balayageWaves.png';
import coloringProcess from '../assets/coloringProcess.png';
const Gallery = () => {
  return (
    <div className="flex flex-col sm:fixed md:static sm:bottom-3 sm:flex-row gap-2 items-center sm:justify-end md:justify-center justify-center py-2 md:py-7 px-2 sm:px-7 md:px-2 pb-23 sm:pb-0 md:pb-23">
      <div className="w-full sm:w-25 md:w-50 flex flex-col items-center justify-center">
        <img
          src={modernLuxuryInterior}
          alt="Modern Luxury Interior"
          className="rounded-xl sm:rounded"
        />
        <p className="mt-2 text-sm sm:text-[10px] md:text-lg sm:w-32 md:w-47 text-neutral-200 text-center">
          Modern Luxury Interior
        </p>
      </div>
      <div className="w-full sm:w-25 md:w-50 flex flex-col items-center justify-center">
        <img
          src={elegantUpdo}
          alt="Elegant updo"
          className="rounded-xl sm:rounded"
        />
        <p className="mt-2 text-sm sm:text-[10px] md:text-lg text-neutral-200 text-center">
          Elegant updo
        </p>
      </div>
      <div className="w-full sm:w-25 md:w-50 flex flex-col items-center justify-center">
        <img
          src={balayageWaves}
          alt="Balayage Waves"
          className="rounded-xl sm:rounded"
        />
        <p className="mt-2 text-sm sm:text-[10px] md:text-lg text-neutral-200 text-center">
          Balayage Waves
        </p>
      </div>
      <div className="w-full sm:w-25 md:w-50 flex flex-col items-center justify-center">
        <img
          src={coloringProcess}
          alt="Coloring Process"
          className="rounded-xl sm:rounded"
        />
        <p className="mt-2 text-sm sm:text-[10px] md:text-lg text-neutral-200 text-center">
          Coloring Process
        </p>
      </div>
    </div>
  );
};

export default Gallery;
