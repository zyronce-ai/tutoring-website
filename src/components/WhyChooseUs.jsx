import {
  HiUsers,
  HiBadgeCheck,
  HiChatAlt2,
  HiTrendingUp,
} from 'react-icons/hi';
import { GiTeacher, GiNotebook } from 'react-icons/gi';

const benefits = [
  {
    icon: HiUsers,
    title: 'Small Batches',
    description:
      'Maximum 10 students per batch, ensuring personalised attention for every child.',
  },
  {
    icon: GiTeacher,
    title: 'Experienced Teachers',
    description:
      'Our faculty holds advanced degrees and has 8+ years of teaching experience on average.',
  },
  {
    icon: HiChatAlt2,
    title: 'Doubt-Clearing Sessions',
    description:
      'Weekly dedicated doubt-solving classes so no question goes unanswered.',
  },
  {
    icon: HiBadgeCheck,
    title: 'Regular Assessments',
    description:
      'Weekly tests and monthly progress reports to track performance closely.',
  },
  {
    icon: GiNotebook,
    title: 'Structured Curriculum',
    description:
      'Well-planned study material aligned with school syllabus and competitive exams.',
  },
  {
    icon: HiTrendingUp,
    title: 'Proven Results',
    description:
      '98% of our students have improved by at least two letter grades within one term.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
            Why Choose Us
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What Sets Us Apart
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="text-2xl" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
