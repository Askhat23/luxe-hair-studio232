import bgImage from '../assets/Hero_bg_image.png';

const Hero = () => {
  return (
    <div
      className="h-[50vh] sm:h-screen md:h-[65vh] bg-cover bg-center flex flex-col items-start"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h1
        className="text-center w-60 sm:w-80 md:w-100 text-4xl sm:text-4xl md:text-7xl font-['Playfair_Display'] font-semibold bg-linear-to-r from-[#660651] via-[#a01d88] to-[#cc59ab] bg-clip-text text-transparent pt-7 sm:pt-3 md:pt-7 pl-3"
        style={{ WebkitTextStroke: '1px #a01d88' }}
      >
        Luxe Hair Studio
      </h1>
      <p
        className="font-['Poppons'] text-center w-60 sm:w-80 md:w-100 text-[#0817ba] text-xs sm:text-xs md:text-xl font-bold"
        style={{ WebkitTextStroke: '0.7px #0817ba' }}
      >
        Est. 2020
      </p>
      <h2
        className="font-['Playfair_Display'] text-[15px] sm:text-xl md:text-3xl w-60 sm:w-80 md:w-100 text-center font-semibold bg-linear-to-r from-[#bb0404] via-[#ef2b2b] to-[#fa4949] bg-clip-text text-transparent pt-7 sm:pt-2 md:pt-10"
        style={{ WebkitTextStroke: '0.1px #bb0404' }}
      >
        <i>Transform Your Look with Confidence</i>
      </h2>
      <div className="font-['Poppons'] text-base sm:text-sm md:text-3xl text-neutral-100 font-bold pl-5 sm:pl-20 md:pl-10 pt-8 sm:pt-0 md:pt-25">
        <table>
          <tr>
            <th className="px-4 py-2 text-left">Service</th>
            <th className="px-4 py-2 text-left">Price</th>
          </tr>
          <tr>
            <td className="px-4 text-left">Haircuts</td>
            <td className="px-4 text-left">$30</td>
          </tr>
          <tr>
            <td className="px-4 text-left">Coloring</td>
            <td className="px-4 text-left">$50</td>
          </tr>
          <tr>
            <td className="px-4 text-left">Styling</td>
            <td className="px-4 text-left">$40</td>
          </tr>
          <tr>
            <td className="px-4 text-left">Treatments</td>
            <td className="px-4 text-left">$60</td>
          </tr>
        </table>
      </div>
    </div>
  );
};

export default Hero;
