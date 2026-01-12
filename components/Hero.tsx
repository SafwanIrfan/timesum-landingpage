import Image from 'next/image'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/2 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 text-balance">
          <span className=" animate-slide-up " style={{ animationDelay: '0.1s' }}>
            Stop losing money on
          </span>
          <span className="gradient-text animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {' '}billing mistakes
          </span>
        </h1>
        
        {/* Subheading */}
        <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-4 max-w-3xl mx-auto text-balance leading-relaxed font-medium animate-slide-up" style={{ animationDelay: '0.3s' }}>
          TimeSum tracks your hours, sums time automatically, and shows your earnings in real time.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="https://timesum.vercel.app/"
            className="group relative bg-primary hover:bg-primary-dark text-white font-bold px-12 py-6 rounded-2xl text-lg transition-all duration-300 shadow-xl shadow-primary/40 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 transform overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Start Tracking Time
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <a
            href="https://timesum.vercel.app/"
            className="group border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-12 py-6 rounded-2xl text-lg transition-all duration-300 hover:scale-105 transform shadow-lg hover:shadow-xl"
          >
            Get Started Free
          </a>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-600 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>Free forever</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>Setup in seconds</span>
          </div>
        </div>
      </div>
            
    </section>
  )
}
