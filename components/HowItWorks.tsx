export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Track time',
      description: 'Start the timer when you begin work. Stop when you\'re done. That\'s it. No complexity, just simplicity.',
      icon: '▶️',
    },
    {
      number: '2',
      title: 'Review earnings',
      description: 'See your total hours and earnings in real time. Organized by project or client. Always know where you stand.',
      icon: '📊',
    },
    {
      number: '3',
      title: 'Download summaries',
      description: 'Export invoice-ready summaries. Send to clients without extra formatting. Professional and polished.',
      icon: '📥',
    },
  ]

  return (
    <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
         
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            How it <span className="gradient-text">works</span>
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to better billing. No learning curve, just results.
          </p>
        </div>
        
        <div className="space-y-6 relative">
          {/* Connection line for desktop */}
          <div className="hidden md:block absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary-light to-primary opacity-20"></div>
          
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="flex flex-col md:flex-row gap-8 items-center bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary/30 group relative hover:-translate-x-2 transform"
            >
              {/* Step number badge */}
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-light text-white rounded-3xl flex items-center justify-center text-4xl font-extrabold shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative z-10">
                  {step.number}
                </div>
                <div className="absolute -top-3 -right-3 text-4xl animate-float opacity-80" style={{ animationDelay: `${index * 0.5}s` }}>
                  {step.icon}
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:opacity-50 transition-opacity duration-500"></div>
              </div>
              
              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl sm:text-4xl font-extrabold mb-4 text-gray-900 group-hover:text-primary transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 -bottom-6 text-primary opacity-30 text-2xl animate-bounce">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
