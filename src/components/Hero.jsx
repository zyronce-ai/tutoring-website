import { HiAcademicCap } from 'react-icons/hi';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-orange-50 pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <HiAcademicCap className="text-lg" />
              Trusted by 500+ Students Across India
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Learn with the{' '}
              <span className="text-primary-600">Best Tutors</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-xl mb-4 leading-relaxed">
              Expert guidance for CBSE, ICSE &amp; State Board students. Small batch
              sizes, personalised attention, and proven results since 2010.
            </p>
            <p className="text-base text-primary-500 font-semibold mb-8">
              Fees starting from &#8377;999/month
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="bg-primary-600 text-white px-8 py-3.5 rounded-xl font-semibold text-lg shadow-lg shadow-primary-200 hover:bg-primary-700 hover:shadow-xl transition-all duration-200 text-center"
              >
                Book a Free Demo Class
              </a>
              <a
                href="#subjects"
                className="border-2 border-gray-300 text-gray-700 px-8 py-3.5 rounded-xl font-semibold text-lg hover:border-primary-500 hover:text-primary-600 transition-all duration-200 text-center"
              >
                Explore Subjects
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80"
                alt="Teacher helping students"
                className="w-full h-full object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg px-4 py-3">
                <p className="text-sm font-bold text-gray-800">15+ Years</p>
                <p className="text-xs text-gray-500">Experience</p>
              </div>
              <div className="absolute -bottom-2 -left-4 bg-orange-100 rounded-xl shadow-lg px-4 py-3">
                <p className="text-sm font-bold text-orange-700">98%</p>
                <p className="text-xs text-gray-500">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
