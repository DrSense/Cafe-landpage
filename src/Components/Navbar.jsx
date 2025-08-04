import logo from '../assets/logo.svg';

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-10 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Business Cafe Logo" className="w-10 h-10" />
          <div className="text-black text-2xl font-bold">
            Business <span className="text-teal-600">Cafe</span>
          </div>
        </div>
        <ul className="flex space-x-4 text-black">
          <li>
            <a href="#home" className="text-teal-600 hover:text-teal-700">Home</a>
          </li>
          <li>
            <a href="#space" className="hover:text-gray-600">Space</a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-600">About</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-600">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;