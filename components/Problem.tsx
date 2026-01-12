export default function Problem() {
  const problems = [
    {
      icon: '🧮',
      title: 'Manual calculations',
      description: 'Adding up hours and minutes by hand. Easy to make mistakes. One wrong calculation can cost you hours of unpaid work.',
      color: 'from-red-400 to-orange-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: '⏰',
      title: 'Time format confusion',
      description: 'Converting between hours and minutes. Wasting time on math instead of doing what you do best.',
      color: 'from-yellow-400 to-amber-500',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: '😰',
      title: 'Invoicing stress',
      description: 'End-of-month panic. Did you bill everything? Did you miss hours? The anxiety of incomplete records.',
      color: 'from-purple-400 to-pink-500',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <section id="problem" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #00CED1 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
         
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Billing shouldn't be{' '}
            <span className="gradient-text">this hard</span>
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Freelancers waste hours every month on manual time tracking and invoicing. 
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary/30 hover:-translate-y-3 transform relative overflow-hidden"
            >
              {/* Hover effect background */}
              <div className={`absolute inset-0 ${problem.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center text-4xl mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  {problem.icon}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900 group-hover:text-gray-900">{problem.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {problem.description}
                </p>
              </div>
              
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
