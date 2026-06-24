import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faInstagram,
  faFacebook,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <div className="fixed bottom-2 md:bottom-5 w-full flex items-center justify-center sm:justify-end md:justify-center">
      <div className="flex flex-col items-center justify-center rounded-xl w-[95%] sm:w-[32%] md:w-[95%] py-2 sm:py-1 md:py-2 gap-0 bg-neutral-700/90 sm:bg-neutral-300/10 md:bg-neutral-700/90 font-['Poppins']">
        <div className="flex gap-3 pb-1 sm:pb-0 md:pb-1">
          <a
            href="https://instagram.com/yourstudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faInstagram}
              className="text-pink-500 text-xl sm:text-sm md:text-3xl hover:text-pink-600"
            />
          </a>
          <a
            href="https://facebook.com/yourstudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faFacebook}
              className="text-blue-600 text-xl sm:text-sm md:text-3xl hover:text-blue-700"
            />
          </a>
          <a
            href="https://twitter.com/yourstudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faTwitter}
              className="text-sky-500 text-xl sm:text-sm md:text-3xl hover:text-sky-600"
            />
          </a>
        </div>
        <p className="text-neutral-200 text-xs sm:text-[8px] md:text-base">
          © 2026 Luxe_Hair_Studio, Astana. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
