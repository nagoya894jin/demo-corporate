import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  {
    number: 'サービス 01',
    title: 'タスクの自動化',
    description:
      '同じ作業の繰り返しに、時間を取られていませんか。担当者の割り当て、期限のリマインド、遅れの報告まで、TASKS. が自動で進めます。チームは本来の仕事に集中できます。',
    image: 'https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20Japanese%20businesswoman%20in%20her%20early%2030s%20wearing%20a%20white%20blouse%2C%20warm%20confident%20smile%2C%20plain%20off-white%20studio%20background%2C%20soft%20natural%20lighting%2C%20corporate%20profile%20photography&width=120&height=120&seq=svc-avatar-01&orientation=squarish&nocache=true',
  },
  {
    number: 'サービス 02',
    title: 'リアルタイムの共同作業',
    description:
      'コメント、メンション、ファイル添付、進捗の更新がすべてタスクに集約されます。メールやチャットを遡って経緯を探す必要はもうありません。',
    image: 'https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20Japanese%20businessman%20in%20his%20mid%2040s%20wearing%20a%20navy%20suit%20without%20a%20tie%2C%20calm%20friendly%20expression%2C%20plain%20off-white%20studio%20background%2C%20soft%20natural%20lighting%2C%20corporate%20profile%20photography&width=120&height=120&seq=svc-avatar-02&orientation=squarish&nocache=true',
  },
  {
    number: 'サービス 03',
    title: '分析とレポート',
    description:
      '時間がどこに使われているかを、数字で正確に把握できます。進捗グラフ、バーンダウンチャート、自社独自のKPIダッシュボードで、経営判断がもっと速く、もっと的確になります。',
    image: 'https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20Japanese%20woman%20in%20her%20late%2020s%20with%20short%20black%20hair%20wearing%20a%20light%20gray%20jacket%2C%20bright%20smile%2C%20plain%20off-white%20studio%20background%2C%20soft%20studio%20lighting%2C%20corporate%20profile%20photography&width=120&height=120&seq=svc-avatar-03&orientation=squarish&nocache=true',
  },
];

const ServiceRow = ({ service, idx }: { service: typeof services[0]; idx: number }) => {
  const rowRef = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  const delays = ['', 'delay-100', 'delay-200'];
  return (
    <div
      ref={rowRef}
      className={`flex flex-col md:flex-row items-start md:items-center gap-6 py-10 group cursor-pointer fade-up ${delays[idx] || ''}`}
    >
      {/* Number */}
      <span className="text-xs text-gray-400 font-semibold tracking-widest w-24 flex-shrink-0">
        {service.number}
      </span>

      {/* Title + desc */}
      <div className="flex-1">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#1c2b3a] transition-colors">
          {service.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-xl">{service.description}</p>
      </div>

      {/* Portrait */}
      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover object-top" />
      </div>

      {/* Arrow */}
      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
        <i className="ri-arrow-right-line text-gray-400 group-hover:text-gray-900 transition-colors text-lg"></i>
      </div>
    </div>
  );
};

const Services = () => {
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const ctaRef = useScrollAnimation<HTMLDivElement>();
  const goToContact = () => {
    if (typeof window !== 'undefined' && window.REACT_APP_NAVIGATE) {
      window.REACT_APP_NAVIGATE('/contact');
    }
  };

  return (
    <section id="plans" className="w-full bg-white py-20 md:py-28 px-8 md:px-12">
      <div className="w-full">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 fade-up">
          <div>
            <div className="w-12 h-px bg-gray-900 mb-6"></div>
            <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
              仕事の流れを、まるごと支える
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">提供サービス</h2>
          </div>
          <div className="w-12 h-px bg-gray-200 hidden lg:block"></div>
        </div>

        {/* Services list */}
        <div className="flex flex-col divide-y divide-gray-200">
          {services.map((service, idx) => (
            <ServiceRow key={idx} service={service} idx={idx} />
          ))}
        </div>

        {/* Book a Demo CTA */}
        <div ref={ctaRef} className="mt-16 flex flex-col md:flex-row items-start md:items-center gap-8 fade-up">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20Japanese%20office%20worker%20woman%20in%20her%2030s%20smiling%20softly%2C%20white%20shirt%2C%20plain%20light%20background%2C%20natural%20light%2C%20corporate%20profile%20photography&width=80&height=80&seq=cta-avatar-01&orientation=squarish&nocache=true"
                alt="TASKS. team member"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden -ml-3">
              <img
                src="https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20Japanese%20salaryman%20in%20his%2040s%20with%20glasses%2C%20gentle%20smile%2C%20light%20gray%20shirt%2C%20plain%20light%20background%2C%20natural%20light%2C%20corporate%20profile%20photography&width=80&height=80&seq=cta-avatar-02&orientation=squarish&nocache=true"
                alt="TASKS. team member"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden -ml-3">
              <img
                src="https://readdy.ai/api/search-image?query=portrait%20headshot%20of%20a%20young%20Japanese%20man%20in%20his%20late%2020s%20wearing%20a%20white%20shirt%2C%20cheerful%20expression%2C%20plain%20light%20background%2C%20natural%20light%2C%20corporate%20profile%20photography&width=80&height=80&seq=cta-avatar-03&orientation=squarish&nocache=true"
                alt="TASKS. team member"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <button
            onClick={goToContact}
            className="flex items-center gap-3 bg-[#1c2b3a] text-white px-8 py-4 font-bold text-sm hover:bg-gray-900 transition-colors cursor-pointer whitespace-nowrap group"
          >
            デモを依頼する
            <span className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
              <i className="ri-arrow-right-up-line text-xs"></i>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
