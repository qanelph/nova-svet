import { useState } from "react"
import Icon from "@/components/ui/icon"

const carouselCards = [
  {
    id: 1,
    category: "Запросы клиентов",
    title: "Создавайте то, что нужно клиентам",
    icon: "ArrowRight",
    mockup: "intercom",
  },
  {
    id: 2,
    category: "Git-интеграция",
    title: "Автоматизируйте PR и коммиты",
    icon: "Plus",
    mockup: "github",
  },
  {
    id: 3,
    category: "Orbit Mobile",
    title: "Управляйте работой откуда угодно",
    icon: "ArrowRight",
    mockup: "mobile",
  },
  {
    id: 4,
    category: "Orbit Asks",
    title: "Превращайте запросы в задачи",
    icon: "ArrowRight",
    mockup: "asks",
  },
  {
    id: 5,
    category: "Интеграции Orbit",
    title: "100+ способов расширить возможности",
    icon: "ArrowRight",
    mockup: "integrations",
  },
  {
    id: 6,
    category: "Интеграция с Figma",
    title: "Связь между разработкой и дизайном",
    icon: "ArrowRight",
    mockup: "figma",
  },
  {
    id: 7,
    category: "Для разработчиков",
    title: "Создавайте плагины через Orbit API",
    icon: "ArrowRight",
    mockup: "api",
  },
] as const

function IntercomMockup() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2 text-xs text-[#424245]">
        <Icon name="MessageSquare" size={14} />
        <span>Intercom</span>
        <span className="text-[#6e6e73]">·</span>
        <span className="text-[#6e6e73]">sarah@example.com</span>
      </div>
      <p className="text-sm text-[#1d1d1f]">
        Нужна разбивка затрат <span className="text-[#6e6e73]">по...</span>
      </p>

      <div className="mt-2 flex items-center gap-2 bg-[#f5f5f7] rounded-lg px-3 py-2">
        <div className="w-5 h-5 bg-[#e5e5ea] rounded flex items-center justify-center">
          <span className="text-[10px] text-[#424245]">A</span>
        </div>
        <span className="text-sm text-[#1d1d1f]">ACME</span>
        <span className="text-xs text-[#6e6e73]">Новый запрос</span>
      </div>

      <div className="mt-1 flex items-center gap-2 bg-[#f5f5f7]/60 rounded-lg px-3 py-2">
        <div className="w-5 h-5 bg-yellow-500/20 rounded flex items-center justify-center">
          <span className="text-[10px] text-yellow-600">◆</span>
        </div>
        <span className="text-sm text-[#424245]">Мультиоблачные</span>
        <span className="text-xs text-[#6e6e73]">затраты</span>
      </div>

      <div className="mt-1 flex items-center gap-2 px-3 py-2">
        <div className="w-4 h-4 rounded-full border border-[#c7c7cc]" />
        <span className="text-sm text-[#6e6e73]">Планирование</span>
        <div className="ml-2 flex items-center gap-1 text-xs text-[#6e6e73]">
          <span>Q4 2025</span>
        </div>
      </div>
    </div>
  )
}

function GitHubMockup() {
  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="flex items-center gap-2 text-xs">
        <Icon name="GitBranch" size={14} className="text-[#6e6e73]" />
        <span className="text-[#424245]">#20319</span>
        <span className="text-[#6e6e73]">igor/lin 15287</span>
        <span className="text-[#0071e3]/70">add sourc...</span>
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6e6e73]">↗</span>
          <span className="text-[#424245]">igor</span>
          <span className="text-[#6e6e73]">связал</span>
          <span className="text-[#0071e3]/70">igor/lin 15287</span>
          <span className="text-[#6e6e73]">add sou...</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6e6e73]">↗</span>
          <span className="text-[#424245]">igor</span>
          <span className="text-[#6e6e73]">изменил статус с В работе...</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6e6e73]">↗</span>
          <span className="text-[#424245]">GitHub</span>
          <span className="text-[#6e6e73]">изменил статус с На ревью...</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6e6e73]">↗</span>
          <span className="text-[#424245]">igor</span>
          <span className="text-[#6e6e73]">изменил статус с Готово...</span>
        </div>
      </div>
    </div>
  )
}

function MobileMockup() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative w-32 h-56 bg-white rounded-2xl border border-black/[0.08] overflow-hidden shadow-sm">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#e5e5ea] rounded-full" />
        <div className="mt-6 px-3">
          <div className="text-[10px] text-[#424245] mb-2">Входящие</div>
          <div className="space-y-1.5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 bg-[#f5f5f7] rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AsksMockup() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-24 h-24 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] flex items-center justify-center">
        <Icon name="X" size={48} className="text-[#424245]" />
      </div>
    </div>
  )
}

function IntegrationsMockup() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-10 h-10 rounded-lg bg-[#f5f5f7] border border-black/[0.06] flex items-center justify-center">
            <Icon name="Puzzle" size={20} className="text-[#6e6e73]" />
          </div>
        ))}
      </div>
    </div>
  )
}

function FigmaMockup() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative">
        <Icon name="Figma" size={64} className="text-[#424245]" />
      </div>
    </div>
  )
}

function ApiMockup() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="bg-[#f5f5f7] rounded-lg px-4 py-2 border border-black/[0.06]">
        <span className="text-xs font-mono text-[#424245]">ORBIT API</span>
      </div>
    </div>
  )
}

function CardMockup({ type }: { type: string }) {
  switch (type) {
    case "intercom":
      return <IntercomMockup />
    case "github":
      return <GitHubMockup />
    case "mobile":
      return <MobileMockup />
    case "asks":
      return <AsksMockup />
    case "integrations":
      return <IntegrationsMockup />
    case "figma":
      return <FigmaMockup />
    case "api":
      return <ApiMockup />
    default:
      return null
  }
}

export function WorkflowsSection() {
  const [scrollPosition, setScrollPosition] = useState(0)

  const scrollLeft = () => {
    setScrollPosition(Math.max(0, scrollPosition - 1))
  }

  const scrollRight = () => {
    setScrollPosition(Math.min(carouselCards.length - 4, scrollPosition + 1))
  }

  return (
    <section className="relative py-24" style={{ backgroundColor: "#f5f5f7" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-16">
          <div className="lg:max-w-xl">
            {/* Orange indicator */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-sm text-[#424245]">Процессы и интеграции</span>
              <Icon name="ChevronRight" size={16} className="text-[#6e6e73]" />
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-medium text-[#1d1d1f] leading-[1.1]">
              Работайте слаженно
              <br />
              между инструментами
            </h2>
          </div>

          {/* Description */}
          <p className="text-[#424245] lg:max-w-sm lg:pt-12">
            Расширьте возможности Orbit с помощью интеграций, которые синхронизируют всю команду и держат фокус на
            главном.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${scrollPosition * (100 / 4)}%)` }}
          >
            {carouselCards.map((card) => (
              <div key={card.id} className="flex-shrink-0 w-[calc(25%-12px)] min-w-[280px]">
                <div className="bg-white border border-black/[0.08] rounded-xl overflow-hidden h-[340px] flex flex-col shadow-sm">
                  {/* Mockup area */}
                  <div className="flex-1 relative overflow-hidden">
                    <CardMockup type={card.mockup} />
                    {/* Fade overlay */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                      style={{
                        background: "linear-gradient(to top, rgba(255,255,255,0.9), transparent)",
                      }}
                    />
                  </div>

                  {/* Card footer */}
                  <div className="p-4 border-t border-black/[0.06]">
                    <div className="flex items-center justify-between gap-3">
                      {/* Text content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#424245] mb-1">{card.category}</p>
                        <p className="text-sm text-[#1d1d1f] leading-snug">{card.title}</p>
                      </div>
                      {/* Icon button */}
                      <button className="flex-shrink-0 w-8 h-8 rounded-full border border-black/[0.12] bg-white flex items-center justify-center text-[#424245] hover:text-[#1d1d1f] hover:border-black/20 transition-colors">
                        <Icon name={card.icon} size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={scrollLeft}
            className="w-10 h-10 rounded-full border border-black/[0.12] bg-white flex items-center justify-center text-[#1d1d1f] hover:border-black/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={scrollPosition === 0}
          >
            <Icon name="ChevronLeft" size={20} />
          </button>
          <button
            onClick={scrollRight}
            className="w-10 h-10 rounded-full border border-black/[0.12] bg-white flex items-center justify-center text-[#1d1d1f] hover:border-black/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={scrollPosition >= carouselCards.length - 4}
          >
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
