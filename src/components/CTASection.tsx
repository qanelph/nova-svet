export function CTASection() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#f5f5f7" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <h2
            className="text-3xl md:text-4xl lg:text-[42px] font-medium text-[#1d1d1f] tracking-tight"
            style={{ letterSpacing: "-0.01em" }}
          >
            Планируй сегодня. Создавай будущее.
          </h2>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 border border-black/20 text-[#1d1d1f] font-medium rounded-full bg-white hover:bg-[#f5f5f7] transition-colors text-sm">
              Связаться с нами
            </button>
            <button className="px-5 py-2.5 bg-[#0071e3] text-white font-medium rounded-full hover:bg-[#0077ed] transition-colors text-sm">
              Начать работу
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
