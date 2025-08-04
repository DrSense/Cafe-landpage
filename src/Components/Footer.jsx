import logo from '../assets/logo.svg';
import facebookIcon from "../assets/fb.svg";
import twitterIcon from "../assets/twt.svg";
import LinkedinIcon from "../assets/in.svg";
import instagramIcon from "../assets/ig.svg";



function Footer() {
  return (
    <footer className="bg-white text-black py-12">
      <div className="border-t border-gray-300 mb-8"></div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        <div>
          <div className="flex items-center space-x-3">
                    <img src={logo} alt="Business Cafe Logo" className="w-9 h-9" />
                    <div className="text-black text-2xl font-bold">
                      Business <span className="text-teal-600">Cafe</span>
                    </div>
                  </div>
          <p className="text-gray-700 my-5">
            Discover your ideal workspace with us. Work smart, not hard in our fully-equipped office spaces.
          </p>
          <div className="flex justify-center space-x-4 mt-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <img src={facebookIcon} alt="Location Icon" className="w-9 h-9 bg-teal-600 rounded-full p-1 mr-3" />
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <img src={twitterIcon} alt="Location Icon" className="w-9 h-9 bg-teal-600 rounded-full p-1 mr-3" />
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <img src={LinkedinIcon} alt="Location Icon" className="w-9 h-9 bg-teal-600 rounded-full p-1 mr-3" />
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <img src={instagramIcon} alt="Location Icon" className="w-9 h-9 bg-teal-600 rounded-full p-1 mr-3" />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-2">Quick Links</h3>
          <div className="w-2/3 border-b-2 border-teal-600 mb-4 mx-auto"></div>
          <ul className="space-y-2">
            <li><a href="#home" className="text-gray-700 hover:text-teal-600">Home</a></li>
            <li><a href="#space" className="text-gray-700 hover:text-teal-600">Space</a></li>
            <li><a href="#about" className="text-gray-700 hover:text-teal-600">About</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-teal-600">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-2">Contact Info</h3>
          <div className="w-2/3 border-b-2 border-teal-600 mb-4 mx-auto"></div>
          <p className="text-gray-700 mb-2">
            Location: Kigali, <span className="text-teal-600">Rwanda</span>
          </p>
          <p className="text-gray-700 mb-2">Email: businesscafe@info.com</p>
          <p className="text-gray-700 mb-2">Phone: +250783787817</p>
          <a
            href="https://maps.google.com/?q=KG%209%20Ave,%20Kigali"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline mt-4 inline-block"
          >
            View Location on Google Map
          </a>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-8 pt-8 text-center text-gray-500">
        <p>
          Copyright &copy; 2023 Business <span className="text-teal-600">Cafe</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;