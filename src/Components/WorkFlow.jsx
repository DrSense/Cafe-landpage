function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
        <div className="md:w-1/2">
          <h2 className="text-xl text-teal-600 font-bold mb-4">About Us</h2>
          <h3 className="text-3xl font-semibold mb-4">
            We offer creative working environments that suit your business
          </h3>        
        </div>

        <div className="hidden md:flex h-40 w-px bg-gray-300 mx-4"></div>
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-gray-600 text-lg mb-6">
            Lorem ipsum dolor sit amet consectetur adipiscing elit torquent, conubia leo rutrum praesent dui turpis lobortis, vulputate pellentesque tristique primis cum tincidunt placerat maecenas, velit metus fermentum eget <br />
            
          </p>
          <span className="text-teal-600 font-bold">
              More About Us
            </span>
        </div>
      </div>
    </section>
  );
}

export default About;