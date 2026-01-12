export default function FinalCTA() {
  return (
    <section id="cta" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary-light to-primary-dark relative overflow-hidden">
      {/* Animated background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, white 1px, transparent 1px), linear-gradient(-45deg, white 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
       
        
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-black leading-tight">
          Ready to simplify{' '}
          <span className="block">your billing?</span>
        </h2>
        
        <p className="text-xl sm:text-2xl md:text-3xl text-black mb-6 max-w-3xl mx-auto leading-relaxed font-medium">
          Start tracking time today. No credit card required.
        </p>
        <p className="text-lg sm:text-xl md:text-2xl text-black font-bold mb-12">
          All core features are free. Forever.
        </p>
        
        {/* Primary CTA */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-12">
          <a
            href="https://timesum.vercel.app/"
            className="group relative bg-black text-primary hover:bg-gray-50 font-extrabold px-14 py-7 rounded-2xl text-xl transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-110 transform overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Get Started Free
              <span className="inline-block ml-3 group-hover:translate-x-2 transition-transform duration-300 text-2xl">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>
        
        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-8 text-black mb-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span className="font-semibold">No credit card</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span className="font-semibold">Free forever</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span className="font-semibold">Setup in seconds</span>
          </div>
        </div>
        
        {/* Feedback CTA */}
        <div className="pt-8 border-t border-white/20">
          <p className="text-base sm:text-lg text-black">
            Have feedback? We'd love to hear from you.
          </p>
          <a href="mailto:mohdsafwan2k5@gmail.com" className="text-base font-semibold sm:text-lg text-white">
          mohdsafwan2k5@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
