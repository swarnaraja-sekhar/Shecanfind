import CountUp from './CountUp';

const stats = [
  { value: 500, label: 'Volunteers', suffix: '+' },
  { value: 1200, label: 'Students Helped', suffix: '+' },
  { value: 50, label: 'Community Programs', suffix: '+' }
];

export default function Impact() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Impact</h2>
        <p className="text-gray-600 mb-8">Together, we are making a measurable difference.</p>

        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="p-6 border rounded-lg">
              <div className="text-3xl font-extrabold text-emerald-600"><CountUp end={s.value} duration={1.4} suffix={s.suffix} /></div>
              <div className="text-gray-600 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}