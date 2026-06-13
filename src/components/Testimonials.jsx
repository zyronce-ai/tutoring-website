import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Ananya Sharma',
    role: 'Class 10 Student (CBSE)',
    review:
      'Excel Tutors completely changed my attitude toward Math. I used to dread the subject, but now it\'s my favourite! The teachers explain everything so clearly. I scored 95/100 in my board exams.',
    rating: 5,
  },
  {
    name: 'Ravi & Sunita Patel',
    role: 'Parents of Aarav (Class 8)',
    review:
      'We saw remarkable improvement in Aarav\'s grades within just two months. The regular progress updates keep us informed, and the doubt-clearing sessions have made him much more confident.',
    rating: 5,
  },
  {
    name: 'Priya Krishnan',
    role: 'Class 12 Student (Science)',
    review:
      'The Science faculty here is outstanding. The practical demonstrations and visual learning aids made Physics and Chemistry so much easier to understand. Highly recommend for board prep!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2">
            Testimonials
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What Our Students Say
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-200"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                &ldquo;{item.review}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(item.name.replace(/&/g, 'and'))}&background=2563eb&color=fff&size=40`}
                  alt={item.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
