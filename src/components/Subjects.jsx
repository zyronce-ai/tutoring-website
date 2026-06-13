import { HiArrowRight } from 'react-icons/hi';
import { FaSquareRootAlt, FaFlask, FaBookOpen } from 'react-icons/fa';

const subjects = [
  {
    icon: FaSquareRootAlt,
    title: 'Mathematics',
    tagline: 'Algebra to Calculus &amp; Vedic Maths',
    description:
      'Build a strong mathematical foundation. We cover Arithmetic, Algebra, Geometry, Trigonometry &amp; Calculus with step-by-step problem-solving techniques. Vedic Maths tricks for faster calculations.',
    color: 'bg-blue-50 text-blue-600',
    hover: 'hover:border-blue-300',
  },
  {
    icon: FaFlask,
    title: 'Science',
    tagline: 'Physics, Chemistry &amp; Biology (JEE/NEET)',
    description:
      'Hands-on conceptual learning with practical examples. Our lab sessions and visual aids make complex topics easy to understand. Special focus on numericals &amp; diagrams for board &amp; competitive exams.',
    color: 'bg-green-50 text-green-600',
    hover: 'hover:border-green-300',
  },
  {
    icon: FaBookOpen,
    title: 'English',
    tagline: 'Grammar, writing &amp; spoken English',
    description:
      'Improve reading comprehension, creative writing, grammar &amp; communication skills. Special focus on public speaking &amp; debate to build confidence in spoken and written English.',
    color: 'bg-orange-50 text-orange-600',
    hover: 'hover:border-orange-300',
  },
];

export default function Subjects() {
  return (
    <section id="subjects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
            Our Courses
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Subjects We Teach
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive coverage from Class 1 to Class 12, tailored to CBSE, ICSE
            &amp; State Boards. Special coaching for JEE, NEET &amp; Olympiad exams.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {subjects.map((subject) => (
            <div
              key={subject.title}
              className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 ${subject.hover} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
            >
              <div
                className={`w-14 h-14 rounded-xl ${subject.color} flex items-center justify-center mb-5`}
              >
                <subject.icon className="text-2xl" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">
                {subject.title}
              </h4>
              <p className="text-sm font-medium text-primary-600 mb-3">
                {subject.tagline}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {subject.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
              >
                Know More
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
