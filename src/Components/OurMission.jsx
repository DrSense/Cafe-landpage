import bgImage from '../assets/mission-bg.jpg';

function Mission() {
  return (
    <section
      className="py-16 bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="container mx-auto text-center px-4 relative z-10">
        <h2 className="text-3xl font-bold mb-6">
          <span className="text-teal-600">Our</span> <span className="text-white">Mission</span>
        </h2>
        <p className="text-lg text-white max-w-3xl mx-auto">
          Lorem ipsum dolor sit amet consectetur adipiscing elit, mattis blandit odio felis aliquet montes turpis consequat, est sociosqu vitae id nec rutrum. Ornare dictumst et eget fames cursus vel penatibus quis posuere, ultrices fermentum libero pretium convallis pharetra.
        </p>
        <div className="flex justify-center items-center mt-8 space-x-2">
          <div className="h-1 w-24 bg-white rounded"></div>
          <div className="h-1 w-24 bg-teal-600 rounded"></div>
        </div>
      </div>
    </section>
  );
}

export default Mission;