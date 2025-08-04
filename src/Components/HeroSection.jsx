import heroImage from '../assets/workspace-hero.jpg';

function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="text-white p-4 w-full">
        <h1 className="text-xl md:text-2xl font-semibold mb-2">The Best WorkSpace in Kigali</h1>
        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          <span className="text-teal-600">Professional</span>, Creative, <br />
          Flexible, Scalable <span className="text-teal-600">Workspace</span>
        </h2>
        <p className="text-lg md:text-xl text-left mb-8 max-w-2xl mx-auto">
          Discover your ideal workspace with us. Work smart, not hard in our fully equipped office spaces. Elevate your Business with flexible solutions tailored to your needs. Find your perfect office today!
        </p>
        <button className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg text-lg">
          Explore
        </button>
      </div>
    </section>
  );
}

export default Hero;