import { motion } from "framer-motion"
import Icon from "@/components/ui/icon"

const agents = [
  { name: "Cursor", isAgent: true, selected: true, icon: "◇" },
  { name: "GitHub Copilot", isAgent: true, selected: false, icon: "◉" },
  { name: "Sentry", isAgent: true, selected: false, icon: "◈" },
  { name: "Leela", isAgent: false, selected: false, icon: "○" },
  { name: "Codex", isAgent: true, selected: false, icon: "◎" },
  { name: "Conor", isAgent: false, selected: false, icon: "○" },
]

export function AISection() {
  return (
    <div className="relative z-20 py-40" style={{ backgroundColor: "#f5f5f7" }}>
      <div className="w-full flex justify-center px-6">
        <div className="w-full max-w-5xl">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[#424245] text-sm">Искусственный интеллект</span>
            <Icon name="ChevronRight" size={16} className="text-[#6e6e73]" />
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-[#1d1d1f] max-w-3xl mb-8"
            style={{
              letterSpacing: "-0.0325em",
              fontVariationSettings: '"opsz" 28',
              fontWeight: 538,
              lineHeight: 1.1,
            }}
          >
            Разработка с ИИ-помощником
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#424245] max-w-md mb-8"
          >
            <span className="text-[#1d1d1f] font-medium">Orbit для агентов.</span> Выбирайте из множества ИИ-агентов и
            делегируйте задачи: от генерации кода до других технических задач.
          </motion.p>

          {/* Learn more button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="px-5 py-2.5 bg-white text-[#1d1d1f] rounded-full border border-black/20 hover:bg-[#f5f5f7] transition-colors text-sm flex items-center gap-2 mb-16"
          >
            Подробнее
            <Icon name="ChevronRight" size={16} />
          </motion.button>

          {/* Agent dropdown mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center mb-24"
          >
            <div
              style={{
                perspective: "900px",
                userSelect: "none",
                WebkitUserSelect: "none",
                width: "100%",
                maxWidth: "720px",
                position: "relative",
              }}
            >
              <div
                style={{
                  transformOrigin: "top",
                  willChange: "transform",
                  transform: "translateY(0%) rotateX(30deg) scale(1.15)",
                  position: "relative",
                }}
              >
                {/* Glass overlay effect */}
                <div
                  style={{
                    border: "1px solid rgba(0,0,0,0.08)",
                    background: "linear-gradient(rgba(255,255,255,0.6) 40%, rgba(245,245,247,0.2) 100%)",
                    borderRadius: "8px",
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    boxShadow:
                      "inset 0 1.5px 5px rgba(255,255,255,0.5), inset 0 -0.75px 0.75px rgba(255,255,255,0.3)",
                    pointerEvents: "none",
                    zIndex: 10,
                  }}
                />

                <div
                  style={{
                    background: "linear-gradient(180deg, transparent 0%, #f5f5f7 100%)",
                    height: "80%",
                    position: "absolute",
                    bottom: "-2px",
                    left: "-180px",
                    right: "-180px",
                    pointerEvents: "none",
                    zIndex: 11,
                  }}
                />

                {/* Input field */}
                <div className="bg-white border border-black/[0.08] rounded-t-xl px-5 py-4">
                  <span className="text-[#6e6e73] italic">Назначить...</span>
                </div>

                {/* Dropdown options */}
                <div className="bg-white border border-t-0 border-black/[0.08] rounded-b-xl py-1">
                  {agents.map((agent, index) => (
                    <div
                      key={agent.name}
                      style={
                        agent.selected
                          ? {
                              transform: "scale(1.04) rotateX(17deg)",
                              background: "linear-gradient(#f0f0f3 0%, #e8e8ed 100%)",
                              borderRadius: "6px",
                              height: "48px",
                              position: "relative",
                              boxShadow:
                                "inset 0 -2.75px 4.75px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
                              zIndex: 20,
                              marginLeft: "-12px",
                              marginRight: "-12px",
                            }
                          : {
                              opacity: 1 - index * 0.15,
                              height: "42px",
                            }
                      }
                    >
                      <div
                        className="flex items-center justify-between h-full"
                        style={{
                          paddingLeft: "24px",
                          paddingRight: "24px",
                          gap: "12px",
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[#6e6e73] text-lg">{agent.icon}</span>
                          <span className={agent.selected ? "text-[#1d1d1f] font-medium" : "text-[#424245]"}>
                            {agent.name}
                          </span>
                          {agent.isAgent && (
                            <span className="text-xs bg-[#f5f5f7] text-[#6e6e73] border border-black/[0.06] px-2 py-0.5 rounded">
                              Агент
                            </span>
                          )}
                        </div>
                        {agent.selected && <Icon name="Check" size={16} className="text-[#424245]" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom divider with two columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left column */}
              <div className="border-t border-r border-b border-black/[0.08] pt-12 pr-12 pb-16">
                <h3 className="text-[#1d1d1f] font-medium text-xl mb-3">Автопилот для продукта</h3>
                <p className="text-[#424245] text-base mb-8">
                  Оптимизируйте рабочие процессы с ИИ-ассистентом для рутинных и ручных задач.
                </p>

                {/* Triage Intelligence Card */}
                <div className="bg-white border border-black/[0.06] rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-5">
                    <svg className="w-4 h-4 text-[#6e6e73]" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 0L9.5 5.5L15 7L9.5 8.5L8 14L6.5 8.5L1 7L6.5 5.5L8 0Z" />
                    </svg>
                    <span className="text-[#6e6e73] text-sm">
                      Умная <span className="text-[#424245]">сортировка</span>
                    </span>
                  </div>

                  {/* Suggestions Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[#6e6e73] text-sm w-20">Рекомендации</span>
                    <div className="flex items-center gap-2">
                      <span
                        className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm"
                        style={{ background: "#7170ff" }}
                      >
                        <span className="w-4 h-4 bg-white/30 rounded-full" />
                        <span className="text-white">nan</span>
                      </span>
                      <span className="flex items-center gap-1.5 bg-[#f5f5f7] rounded-md px-2 py-1 text-sm text-[#6e6e73]">
                        <span className="w-3 h-3 border border-black/20 rounded" />
                        Рефакторинг приложения
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-[#6e6e73]">
                        <span className="w-2 h-2 bg-[#c7c7cc] rounded-full" />
                        Slack
                      </span>
                    </div>
                  </div>

                  {/* Duplicate Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[#6e6e73] text-sm w-20">Дубликат</span>
                  </div>

                  {/* Related Row */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[#6e6e73] text-sm w-20">Связано с</span>
                  </div>

                  {/* Expanded Suggestion Card */}
                  <div className="bg-[#f5f5f7] rounded-lg p-4 ml-4">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-5 bg-[#c7c7cc] rounded-full" />
                      <span className="text-[#424245] text-sm font-medium">nan</span>
                    </div>

                    <p className="text-[#6e6e73] text-xs mb-2">Почему этот исполнитель</p>
                    <p className="text-[#6e6e73] text-sm mb-4">
                      Этот человек работал над похожими задачами, связанными с производительностью мобильного приложения
                    </p>

                    <p className="text-[#6e6e73] text-xs mb-2">Альтернативы</p>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="flex items-center gap-1.5 bg-white border border-black/[0.06] rounded-md px-2 py-1 text-sm">
                        <span className="w-4 h-4 bg-[#c7c7cc] rounded-full" />
                        <span className="text-[#424245]">yann</span>
                      </span>
                      <span className="flex items-center gap-1.5 bg-white border border-black/[0.06] rounded-md px-2 py-1 text-sm">
                        <span className="w-4 h-4 bg-[#c7c7cc] rounded-full" />
                        <span className="text-[#424245]">erin</span>
                      </span>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 bg-white border border-black/[0.08] hover:bg-[#f5f5f7] text-[#424245] text-sm py-2.5 rounded-md transition-colors">
                      <Icon name="Check" size={16} />
                      Принять
                    </button>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="border-t border-b border-black/[0.08] pt-12 pl-12 pb-16">
                <h3 className="text-[#1d1d1f] font-medium text-xl mb-3">Orbit MCP</h3>
                <p className="text-[#424245] text-base mb-8">
                  Подключите Orbit к любимым инструментам: Cursor, Claude, ChatGPT и другим.
                </p>

                {/* MCP Code Snippet */}
                <div className="bg-white border border-black/[0.06] rounded-xl p-5 font-mono text-sm">
                  <p className="text-[#6e6e73] mb-3">//mcp.orbit.app/sse</p>
                  <div className="space-y-1 mb-6">
                    <p>
                      <span className="text-orange-500/80">"mcpServers"</span>
                      <span className="text-[#6e6e73]">: {"{"}</span>
                    </p>
                    <p className="pl-4">
                      <span className="text-orange-500/80">"orbit"</span>
                      <span className="text-[#6e6e73]">: {"{"}</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-orange-500/80">"command"</span>
                      <span className="text-[#6e6e73]">: </span>
                      <span className="text-green-600/80">"npx"</span>
                    </p>
                  </div>

                  {/* Ask Anything Input */}
                  <div className="bg-[#f5f5f7] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-0.5 h-5 bg-[#c7c7cc]" />
                      <span className="text-[#6e6e73]">Спросите что угодно</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1.5 border border-black/[0.08] bg-white text-[#424245] text-sm px-3 py-1.5 rounded-full hover:bg-[#f5f5f7] transition-colors">
                        <Icon name="Paperclip" size={14} />
                        Файл
                      </button>
                      <button className="flex items-center gap-1.5 border border-black/[0.08] bg-white text-[#424245] text-sm px-3 py-1.5 rounded-full hover:bg-[#f5f5f7] transition-colors">
                        <Icon name="Globe" size={14} />
                        Поиск
                      </button>
                      <button className="flex items-center gap-1.5 border border-black/[0.08] bg-white text-[#424245] text-sm px-3 py-1.5 rounded-full hover:bg-[#f5f5f7] transition-colors">
                        <Icon name="Lightbulb" size={14} />
                        Анализ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
