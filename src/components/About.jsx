import { HiLightBulb, HiChartBar } from 'react-icons/hi';
import { FaUserGraduate } from 'react-icons/fa';

const stats = [
  { icon: FaUserGraduate, value: '500+', label: 'Students Taught' },
  { icon: HiLightBulb, value: '15+', label: 'Years Experience' },
  { icon: HiChartBar, value: '98%', label: 'Success Rate' },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80"
              alt="Students studying together"
              className="rounded-2xl shadow-lg w-full max-w-md mx-auto aspect-square object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-primary-600 text-white rounded-xl px-6 py-4 shadow-lg hidden sm:block">
              <p className="text-2xl font-bold">10:1</p>
              <p className="text-sm text-primary-100">Student-Teacher Ratio</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
              About Us
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Excel Tutors?
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              At Excel Tutors, we believe every student has the potential to
              excel.               Founded in 2010 by Dr. Priya Sharma, our academy has grown
              from a small home-based class in Rohini to a trusted tuition centre
              serving over 500 students across Delhi-NCR.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our teaching philosophy blends conceptual clarity with
              exam-oriented practice. We keep batch sizes small (max 10
              students) so every child gets the individual attention they
              deserve.
            </p>
            <ul className="space-y-3">
              {[
                'Qualified &amp; experienced faculty',
                'Personalised learning plans',
                'Regular progress reports for parents',
                'Weekly doubt-clearing sessions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-gray-50 rounded-xl py-6 px-4 hover:shadow-md transition-shadow duration-200"
            >
              <stat.icon className="text-3xl text-primary-600 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
