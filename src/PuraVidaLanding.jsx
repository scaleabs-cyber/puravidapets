import React from 'react';

const PuraVidaLanding = () => {
  return (
    <div className="min-h-screen bg-cream">
        {/* Header & Navigation */}
        <header className="sticky top-0 z-50 bg-white shadow-md">
          <nav className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-display font-bold text-deep-green">
                Pura Vida Pets
              </div>
              <div className="hidden md:flex space-x-8">
                <a href="#home" className="text-deep-green hover:text-primary transition-colors">Home</a>
                <a href="#about" className="text-deep-green hover:text-primary transition-colors">About</a>
                <a href="#reviews" className="text-deep-green hover:text-primary transition-colors">Reviews</a>
                <a href="#service-areas" className="text-deep-green hover:text-primary transition-colors">Service Areas</a>
                <a href="#booking" className="text-deep-green hover:text-primary transition-colors">Booking</a>
              </div>
              <a 
                href="#booking" 
                className="bg-primary text-white px-6 py-2 rounded-full hover:bg-cta-hover transition-colors font-medium"
              >
                Book a Pack Walk
              </a>
            </div>
          </nav>
        </header>

        <main>
          {/* Hero Section */}
          <section id="home" className="relative min-h-screen flex items-center justify-center">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Pack of dogs hiking on a forest trail" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-deep-green bg-opacity-40"></div>
            </div>
            
            <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
                Happy Dog. Happy Hiker. Your Dog's Next Great Adventure Starts Here.
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-cream">
                2+ hour structured trail hikes that provide socialization, enrichment, and the exercise your dog craves.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#booking" 
                  className="bg-primary text-white px-8 py-4 rounded-full hover:bg-cta-hover transition-colors font-medium text-lg"
                >
                  Book a Pack Walk
                </a>
                <a 
                  href="#how-it-works" 
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-deep-green transition-colors font-medium text-lg"
                >
                  See How It Works
                </a>
              </div>
            </div>
          </section>

          {/* Trust Badges */}
          <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                <div className="flex items-center gap-2 text-deep-green">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-medium">Insured & Bonded</span>
                </div>
                <div className="flex items-center gap-2 text-deep-green">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-medium">Certified Handlers</span>
                </div>
                <div className="flex items-center gap-2 text-deep-green">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="font-medium">GPS & Photo Updates</span>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section id="how-it-works" className="py-20 bg-cream">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-deep-green mb-16">
                How It Works
              </h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-4">Assessment</h3>
                  <p className="text-gray-700">
                    We meet your dog to assess temperament, energy level, and social compatibility with our pack.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-4">Pack Match & Pick-Up</h3>
                  <p className="text-gray-700">
                    We carefully match your dog with compatible pack members and provide safe transportation to the trail.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-4">2+ Hour Trail Hike</h3>
                  <p className="text-gray-700">
                    Your dog enjoys structured exercise, socialization, and mental enrichment on beautiful New Jersey trails.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits Grid */}
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-deep-green mb-16">
                Why Pack Walking?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🐕</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Socialization</h3>
                  <p className="text-gray-700">
                    Dogs learn proper social skills and build confidence through structured pack interactions.
                  </p>
                </div>
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🏃</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Structured Exercise</h3>
                  <p className="text-gray-700">
                    2+ hours of guided physical activity tailored to your dog's energy level and fitness needs.
                  </p>
                </div>
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🧠</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Mental Enrichment</h3>
                  <p className="text-gray-700">
                    Trail exploration, scent work, and new experiences keep your dog mentally stimulated.
                  </p>
                </div>
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">✨</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Better Manners</h3>
                  <p className="text-gray-700">
                    Professional guidance helps improve leash walking, recall, and overall behavior.
                  </p>
                </div>
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">❤️</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Health Benefits</h3>
                  <p className="text-gray-700">
                    Regular exercise improves cardiovascular health, joint mobility, and overall wellness.
                  </p>
                </div>
                <div className="text-center p-6 rounded-lg bg-cream">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">📱</span>
                  </div>
                  <h3 className="text-xl font-semibold text-deep-green mb-3">Real-time Updates</h3>
                  <p className="text-gray-700">
                    GPS tracking and photo updates keep you connected to your dog's adventure.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section id="reviews" className="py-20 bg-cream">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-deep-green mb-16">
                What Pet Parents Say
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "My dog Max comes home exhausted and happy after every pack walk. The socialization has made such a difference in his confidence!"
                  </p>
                  <div className="font-semibold text-deep-green">- Sarah M., Bridgewater</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "The GPS tracking and photos give me peace of mind. I love seeing my dog having fun with his pack friends on the trails."
                  </p>
                  <div className="font-semibold text-deep-green">- Mike R., Summit</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "Professional, reliable, and my dog absolutely loves it. The 2+ hour hikes are perfect for his high energy level."
                  </p>
                  <div className="font-semibold text-deep-green">- Jennifer L., Morristown</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "The handlers are amazing with the dogs. You can tell they really care about each dog's individual needs and safety."
                  </p>
                  <div className="font-semibold text-deep-green">- David K., Westfield</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "My rescue dog was nervous around other dogs, but the pack walks have helped her become so much more social and confident."
                  </p>
                  <div className="font-semibold text-deep-green">- Lisa T., Basking Ridge</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {'★'.repeat(5)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "Best investment in my dog's wellbeing. The structured exercise and mental stimulation have improved his behavior at home too."
                  </p>
                  <div className="font-semibold text-deep-green">- Robert H., Madison</div>
                </div>
              </div>
            </div>
          </section>

          {/* Service Areas */}
          <section id="service-areas" className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-deep-green mb-16">
                Service Areas
              </h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-primary mb-6">Somerset County</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Bridgewater</li>
                    <li>Basking Ridge</li>
                    <li>Bernardsville</li>
                    <li>Far Hills</li>
                    <li>Peapack-Gladstone</li>
                    <li>Bedminster</li>
                    <li>Branchburg</li>
                    <li>Hillsborough</li>
                  </ul>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-primary mb-6">Union County</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Summit</li>
                    <li>Westfield</li>
                    <li>New Providence</li>
                    <li>Berkeley Heights</li>
                    <li>Mountainside</li>
                    <li>Springfield</li>
                    <li>Millburn</li>
                    <li>Short Hills</li>
                  </ul>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-primary mb-6">Morris County</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Morristown</li>
                    <li>Madison</li>
                    <li>Chatham</li>
                    <li>Mendham</li>
                    <li>Chester</li>
                    <li>Long Valley</li>
                    <li>Flanders</li>
                    <li>Mount Olive</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* About */}
          <section id="about" className="py-20 bg-cream">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-deep-green mb-16">
                  About Pura Vida Pets
                </h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <img 
                      src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1964&q=80" 
                      alt="Professional dog handler with pack of dogs on trail" 
                      className="w-full h-80 object-cover rounded-lg shadow-md"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="text-lg text-gray-700 mb-6">
                      At Pura Vida Pets, we believe in the "pure life" philosophy—embracing the joy, adventure, and natural instincts that make dogs truly happy. Our pack walking service goes beyond simple exercise; it's about creating meaningful experiences that enrich your dog's life.
                    </p>
                    <p className="text-lg text-gray-700 mb-6">
                      Our certified handlers are passionate about canine behavior, safety, and wellbeing. With years of experience in dog training and pack management, we ensure every adventure is structured, safe, and tailored to your dog's individual needs.
                    </p>
                    <p className="text-lg text-gray-700">
                      We're proud to serve the beautiful communities of Somerset, Union, and Morris Counties, where we have access to some of New Jersey's most scenic trails and natural areas. Your dog's next great adventure is just a booking away.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Booking Section */}
          <section id="booking" className="py-20 bg-primary">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
                  Ready to Book Your Dog's Adventure?
                </h2>
                <p className="text-xl text-cream mb-12">
                  Join our pack and give your dog the structured exercise, socialization, and enrichment they deserve.
                </p>
                
                {/* High Level Calendar Placeholder */}
                <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                  <h3 className="text-2xl font-semibold text-deep-green mb-4">Book Your Pack Walk</h3>
                  <p className="text-gray-600 mb-6">
                    {/* TODO: Replace this div with your High Level calendar embed code */}
                    <div className="bg-gray-100 p-8 rounded-lg border-2 border-dashed border-gray-300">
                      <p className="text-gray-500 text-lg">
                        📅 High Level Calendar Booking Widget Goes Here
                      </p>
                      <p className="text-sm text-gray-400 mt-2">
                        Replace this placeholder with your High Level calendar HTML embed code
                      </p>
                    </div>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="tel:+1-XXX-XXX-XXXX" 
                    className="bg-white text-primary px-8 py-4 rounded-full hover:bg-cream transition-colors font-medium text-lg"
                  >
                    Call (XXX) XXX-XXXX
                  </a>
                  <a 
                    href="mailto:info@puravidapets.com" 
                    className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-primary transition-colors font-medium text-lg"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-deep-green text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-2xl font-display font-bold mb-4">Pura Vida Pets</h3>
                <p className="text-cream mb-4">
                  Professional pack walking and trail hiking services for dogs in New Jersey.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-cream hover:text-accent transition-colors">Facebook</a>
                  <a href="#" className="text-cream hover:text-accent transition-colors">Instagram</a>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="#home" className="text-cream hover:text-accent transition-colors">Home</a></li>
                  <li><a href="#about" className="text-cream hover:text-accent transition-colors">About</a></li>
                  <li><a href="#reviews" className="text-cream hover:text-accent transition-colors">Reviews</a></li>
                  <li><a href="#service-areas" className="text-cream hover:text-accent transition-colors">Service Areas</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Service Areas</h4>
                <ul className="space-y-2 text-cream">
                  <li>Somerset County</li>
                  <li>Union County</li>
                  <li>Morris County</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-cream">
                  <li>Phone: (XXX) XXX-XXXX</li>
                  <li>Email: info@puravidapets.com</li>
                  <li>Hours: Mon-Fri 7AM-6PM</li>
                  <li>Sat-Sun 8AM-5PM</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-600 mt-8 pt-8 text-center text-cream">
              <p>&copy; 2024 Pura Vida Pets. All rights reserved. | Insured & Bonded</p>
            </div>
          </div>
        </footer>

        {/* Sticky Mobile CTA */}
        <div className="fixed bottom-4 right-4 z-50 md:hidden">
          <a 
            href="#booking" 
            className="bg-primary text-white px-6 py-3 rounded-full shadow-lg hover:bg-cta-hover transition-colors font-medium"
          >
            Book Now
          </a>
        </div>
      </div>
  );
};

export default PuraVidaLanding;
