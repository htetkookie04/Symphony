import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import AliceImage from './image/Alice.jpg';
import HyperImage from './image/Hyper.png';
import KookieImage from './image/Kookie.png';
import PoutImage from './image/pout.jpg';
import UtopiumImage from './image/Utopium.jpg';
import GroupImage from './image/group.png';
import TitanLibraryImage from '@src/image/Titan library.png';

function App() {
  // Add smooth scroll behavior to html
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Gradient Background Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-pink-200/40 via-purple-200/30 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-200/40 via-green-200/30 to-transparent rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
        <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] bg-gradient-to-br from-pink-200/30 to-purple-100/20 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] blur-2xl" />
        <div className="absolute bottom-[15%] left-[8%] w-[250px] h-[250px] bg-gradient-to-br from-blue-200/30 to-pink-100/20 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] blur-2xl" />
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 pt-20">
        {/* Home Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center px-6 py-20 scroll-mt-20"
          style={{
            backgroundImage: `url(${GroupImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative container mx-auto text-center">
            <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight">
              Welcome Symphony
            </h1>
            <p className="hero-subtitle text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed font-medium">
              where computer science meets innovative digital solutions. Explore our portfolio of projects and
              cutting-edge experiences crafted by passionate University of Computer Studies students.
            </p>
          </div>
        </section>

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="min-h-screen flex items-center justify-center px-6 py-20 scroll-mt-20 bg-white/50"
        >
          <div className="container mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Our Portfolio
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
             Dive into our collection of standout projects and digital experiences, where technical expertise meets creativity and strategic thinking.            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow ${
                    item === 1 ? 'cursor-pointer' : ''
                  }`}
                  onClick={() => {
                    if (item === 1) {
                      window.location.href = 'https://library-titan-123.netlify.app/';
                    }
                  }}
                >
                  <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                    {item === 1 ? (
                      <img
                        src={TitanLibraryImage}
                        alt="Titan Library Website"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {item === 1 ? 'Titan Library Website' : `Project ${item}`}
                  </h3>
                  <p className="text-gray-600 mt-2">
                    {item === 1 ? 'HTML, CSS, Javascript' : 'Creative design project'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Section */}
        <section
          id="trending"
          className="min-h-screen flex items-center justify-center px-6 py-20 scroll-mt-20"
        >
          <div className="container mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Trending Now
            </h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Stay updated with the latest trends in design, technology, and creative innovation, brought to you by our team of passionate computer students.            </p>
            <div className="mt-12 max-w-4xl mx-auto space-y-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-left"
                >
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    Trending Topic {item}
                  </h3>
                  <p className="text-gray-600">
                    {item === 2
                      ? "Discover the innovative approaches and technologies we're exploring in our projects."
                      : item === 3
                      ? 'Dive into the future of design and digital experiences, as we collaborate to push boundaries.'
                      : 'Explore the latest insights and trends shaping the creative industry today, developed by our team.'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-screen flex items-center justify-center px-6 py-20 scroll-mt-20 bg-white/50"
        >
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
                About Our Team
              </h2>
              <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                We're a creative design studio crafting standout brands and digital experiences. From logos to web design, our work combines strategy and artistry to bring your vision to life.
              </p>
            </div>

            {/* Team Members Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 xl:gap-12 justify-items-center">
              {/* Team Member 1 - Leader */}
              <div className="flex flex-col items-center text-center group">
                <div className="mb-5">
                  <img
                    src={HyperImage}
                    alt="Leader"
                    className="w-[180px] h-[180px] rounded-full object-cover border-4 border-white/80 shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Hyper</h3>
                <p className="text-sm text-gray-600 italic">Leader</p>
              </div>

              {/* Team Member 2 - Kookie Member */}
              <div className="flex flex-col items-center text-center group">
                <div className="mb-5">
                  <img
                    src={KookieImage}
                    alt="Kookie Member"
                    className="w-[180px] h-[180px] rounded-full object-cover border-4 border-white/80 shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Kookie</h3>
                <p className="text-sm text-gray-600 italic">Member</p>
              </div>

              {/* Team Member 3 - Utopium Member */}
              <div className="flex flex-col items-center text-center group">
                <div className="mb-5">
                  <img
                    src={UtopiumImage}
                    alt="Utopium Member"
                    className="w-[180px] h-[180px] rounded-full object-cover border-4 border-white/80 shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Utopium</h3>
                <p className="text-sm text-gray-600 italic">Member</p>
              </div>

              {/* Team Member 4 - Alice Member */}
              <div className="flex flex-col items-center text-center group">
                <div className="mb-5">
                  <img
                    src={AliceImage}
                    alt="Alice Member"
                    className="w-[180px] h-[180px] rounded-full object-cover border-4 border-white/80 shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Alice</h3>
                <p className="text-sm text-gray-600 italic">Member</p>
              </div>

              {/* Team Member 5 - Pout Member */}
              <div className="flex flex-col items-center text-center group">
                <div className="mb-5">
                  <img
                    src={PoutImage}
                    alt="Pout Member"
                    className="w-[180px] h-[180px] rounded-full object-cover border-4 border-white/80 shadow-lg group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Pout</h3>
                <p className="text-sm text-gray-600 italic">Member</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

