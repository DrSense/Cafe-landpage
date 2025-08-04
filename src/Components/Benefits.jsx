import safeSpace from "../assets/greenery.jpg";
import beneIcon from "../assets/Bene-icon.svg";

function Benefits() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-xl text-teal-600  mb-4">Your Benefits</h2>
        <h3 className="text-3xl font-bold mb-8">Why Choose Us</h3>
        <p className="text-lg text-gray-600 mb-12">
          Unleash your productivity with our premium workspace solutions. Elevate your work game and join the winning team today
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <div className="flex flex-col gap-6 h-full justify-center">
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">24/7 Access</h4>
              <p className="text-gray-600 text-sm">Work anytime with unrestricted access to our space.</p>
            </div>
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">High Speed Wifi</h4>
              <p className="text-gray-600 text-sm">Enjoy lightning-fast internet for all your needs.</p>
            </div>
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">Great Location</h4>
              <p className="text-gray-600 text-sm">Located in the heart of the city for easy access.</p>
            </div>
          </div>

          <div className="flex flex-col justify-center h-full">
            <img src={safeSpace} className="w-full h-full object-cover rounded-lg shadow-lg min-h-[340px] max-h-[600px]" alt="tree" />
          </div>

          <div className="flex flex-col gap-6 h-full justify-center">
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">Parking Area</h4>
              <p className="text-gray-600 text-sm">Ample parking space for your convenience.</p>
            </div>
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">Outdoor Space</h4>
              <p className="text-gray-600 text-sm">Relax or work in our beautiful outdoor areas.</p>
            </div>
            <div className="bg-teal-100 p-6 rounded-lg shadow-md flex flex-col items-center text-center h-full">
              <img src={beneIcon} alt="Benefit Icon" className="w-13 h-13 mb-4 rounded-full bg-teal-600 p-2" />
              <h4 className="text-l font-semibold mb-2">Creative Space</h4>
              <p className="text-gray-600 text-sm">Inspiring environment for creative minds.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Benefits;