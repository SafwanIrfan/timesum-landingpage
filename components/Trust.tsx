export default function Trust() {
  const trustPoints = [
    {
      icon: '🔒',
      title: 'Secure and encrypted',
      description: 'Your data is protected with encryption. We take security seriously. Your privacy is our priority.',
      gradient: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: '⚡',
      title: 'Lightweight and fast',
      description: 'No bloat. No distractions. Just the tools you need to track time. Fast, responsive, and reliable.',
      gradient: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: '🆓',
      title: 'Core features free',
      description: 'Track time, see earnings, and export summaries. All free, forever. No hidden costs, no surprises.',
      gradient: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-50',
    },
  ]

  return (
    <section id="trust" className="py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, #00CED1 1px, transparent 1px), linear-gradient(-45deg, #00CED1 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
         
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Built for <span className="gradient-text">trust</span> and simplicity
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your time tracking should be reliable, fast, and free.
            <span className="block mt-2 font-semibold text-gray-700">No compromises, no complexity.</span>
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="group text-center bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary/30 hover:-translate-y-3 transform relative overflow-hidden"
            >
              {/* Hover background */}
              <div className={`absolute inset-0 ${point.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br ${point.gradient} flex items-center justify-center text-5xl shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative`}>
                  {point.icon}
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl group-hover:opacity-50 transition-opacity duration-500"></div>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-5 text-gray-900">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {point.description}
                </p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-16 h-16 border-2 border-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
