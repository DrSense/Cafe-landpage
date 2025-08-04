
import officeImage from '../assets/office.jpeg';
import coffeeImage from '../assets/coffee.jpeg';
import eventSpaceImage from '../assets/event-space.jpeg';

function Services() {
  return (
    <section id="space" className="py-16 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">We Offer creative working environments</h2>
        <p className="text-lg text-gray-600 mb-12">Find your perfect workspace. Choose from versatile options tailored to your needs</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          <div className="bg-white rounded-lg shadow-md flex flex-col items-center">
            <img src={officeImage} alt="Renting Offices" className="w-full h-48 object-cover mb-0 mt-0" />
            <h3 className="text-xl font-semibold mb-2 text-teal-600 mt-4">
              Renting Offices
            </h3>
            <div className="w-2/3 mx-auto border-b-2 border-teal-600 mb-4"></div>
            <p className="text-gray-600 text-center m-4">
              Lorem ipsum dolor sit amet consectetur adipiscing elit mollis mauris
            </p>
            <button className="text-teal-600 mb-4 hover:underline">Learn More</button>
          </div>

          <div className="bg-white rounded-lg shadow-md flex flex-col items-center">
            <img src={coffeeImage} alt="Coffee Shop" className="w-full h-48 object-cover mb-0 mt-0" />
            <h3 className="text-xl font-semibold mb-2 text-teal-600 mt-4">
              Coffee Shop
            </h3>
            <div className="w-2/3 mx-auto border-b-2 border-teal-600 mb-4"></div>
            <p className="text-gray-600 text-center m-4">
              Lorem ipsum dolor sit amet consectetur adipiscing elit mollis mauris
            </p>
            <button className="text-teal-600 mb-4 hover:underline">Learn More</button>
          </div>

          <div className="bg-white rounded-lg shadow-md flex flex-col items-center">
            <img src={eventSpaceImage} alt="Private Event Space" className="w-full h-48 object-cover mb-0 mt-0" />
            <h3 className="text-xl font-semibold mb-2 text-teal-600 mt-4">
              Private Event Space
            </h3>
            <div className="w-2/3 mx-auto border-b-2 border-teal-600 mb-4"></div>
            <p className="text-gray-600 text-center m-4">
              Lorem ipsum dolor sit amet consectetur. adipiscing elit mollis mauris
            </p>
            <button className="text-teal-600 mb-4 hover:underline">Learn More</button>
          </div>
        </div>

        <div className="flex justify-center items-center mt-10 space-x-4">
          <span className="inline-block w-6 h-6 border-4 border-teal-600 rounded-full"></span>
          <span className="inline-block w-6 h-6 bg-teal-600 rounded-full"></span>
        </div>
      </div>
    </section>
  );
}

export default Services;