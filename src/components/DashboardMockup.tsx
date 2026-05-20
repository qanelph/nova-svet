import type React from "react"
import { motion } from "framer-motion"
import {
  Inbox,
  CircleUser,
  Layers,
  FolderKanban,
  LayoutGrid,
  Users,
  Smartphone,
  Map,
  FileText,
  ChevronDown,
  ChevronRight,
  CirclePower,
  Search,
  Plus,
  Link2,
  MoreHorizontal,
  Sparkles,
  Settings,
  HelpCircle,
} from "lucide-react"

export function DashboardMockup() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  }

  const panelVariants = {
    hidden: {
      opacity: 0,
      x: 100,
      y: -80,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.div
      className="w-full h-full flex overflow-hidden"
      style={{ backgroundColor: "#ffffff" }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Sidebar */}
      <motion.div
        className="w-[220px] h-full flex flex-col shrink-0 border-r border-black/[0.08]"
        style={{ backgroundColor: "#f5f5f7" }}
        variants={panelVariants}
      >
        {/* Logo */}
        <div className="p-3 border-b border-black/[0.08]">
          <div className="flex items-center gap-2 px-2 py-1.5">
            <CirclePower className="w-5 h-5 text-[#1d1d1f]" />
            <span className="text-[#1d1d1f] font-semibold text-sm">Orbit</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#6e6e73] ml-auto" />
          </div>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="flex items-center gap-2 px-2.5 py-1.5 bg-white border border-black/[0.08] rounded-md text-[#6e6e73] text-xs">
            <Search className="w-3.5 h-3.5" />
            <span>Поиск...</span>
            <span className="ml-auto text-[10px] bg-[#f5f5f7] border border-black/[0.06] px-1.5 py-0.5 rounded">⌘K</span>
          </div>
        </div>

        {/* Main nav */}
        <div className="px-3 space-y-0.5">
          <NavItem icon={Inbox} label="Входящие" badge={3} active />
          <NavItem icon={CircleUser} label="Мои задачи" />
        </div>

        {/* Workspace section */}
        <div className="mt-5 px-3">
          <div className="px-2 py-1 text-[10px] text-[#6e6e73] font-medium uppercase tracking-wider flex items-center gap-1">
            Пространство
          </div>
          <div className="space-y-0.5 mt-1">
            <NavItem icon={Layers} label="Инициативы" hasSubmenu />
            <NavItem icon={FolderKanban} label="Проекты" hasSubmenu />
            <NavItem icon={LayoutGrid} label="Представления" hasSubmenu />
            <NavItem icon={Users} label="Команды" hasSubmenu />
          </div>
        </div>

        {/* Favorites section */}
        <div className="mt-5 px-3">
          <div className="px-2 py-1 text-[10px] text-[#6e6e73] font-medium uppercase tracking-wider flex items-center gap-1">
            Избранное
          </div>
          <div className="space-y-0.5 mt-1">
            <NavItem icon={Smartphone} label="Мобильное приложение" color="text-blue-500" />
            <NavItem icon={Map} label="Роадмап Q1" color="text-orange-500" />
            <NavItem icon={FileText} label="API Документация" color="text-emerald-500" />
          </div>
        </div>

        {/* Teams section */}
        <div className="mt-5 px-3 flex-1">
          <div className="px-2 py-1 text-[10px] text-[#6e6e73] font-medium uppercase tracking-wider flex items-center gap-1">
            Ваши команды
          </div>
          <div className="space-y-0.5 mt-1">
            <NavItem icon={Sparkles} label="Продукт" hasSubmenu />
            <NavItem icon={Settings} label="Разработка" hasSubmenu />
          </div>
        </div>

        {/* Bottom */}
        <div className="p-3 border-t border-black/[0.08]">
          <NavItem icon={HelpCircle} label="Помощь" />
        </div>
      </motion.div>

      {/* Inbox List */}
      <motion.div
        className="w-[320px] h-full flex flex-col shrink-0 border-r border-black/[0.08]"
        style={{ backgroundColor: "#fafafa" }}
        variants={panelVariants}
      >
        <div className="px-4 py-3 border-b border-black/[0.08] flex items-center justify-between">
          <h3 className="text-[#1d1d1f] font-semibold text-sm">Входящие</h3>
          <div className="flex items-center gap-2">
            <button className="text-[#6e6e73] hover:text-[#1d1d1f] transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto scrollbar-hide">
          <InboxItem
            id="ENG-135"
            title="Рефакторинг краулера"
            subtitle="nan назначил вам"
            time="2ч"
            avatar="https://i.pravatar.cc/32?img=1"
            status="in-progress"
            active
          />
          <InboxItem
            id="LLM"
            title="LLM Чат-бот"
            subtitle="Обновление проекта от raissa"
            time="1д"
            avatar="https://i.pravatar.cc/32?img=2"
            status="todo"
            isProject
          />
          <InboxItem
            id="ENG-159"
            title="Ошибка загрузки изображений"
            subtitle="SLA нарушен"
            time="2д"
            avatar="https://i.pravatar.cc/32?img=3"
            status="bug"
          />
          <InboxItem
            id="DES-498"
            title="Редизайн настроек..."
            subtitle="karri упомянул вас"
            time="4ч"
            avatar="https://i.pravatar.cc/32?img=4"
            status="todo"
          />
          <InboxItem
            id="ENG-160"
            title="Движок Holtzmann сломан"
            subtitle="Вы просили напомнить"
            time="1н"
            avatar="https://i.pravatar.cc/32?img=5"
            status="bug"
          />
          <InboxItem
            title="Эксперименты с регистрацией"
            subtitle="Добавлен в проект"
            avatar="https://i.pravatar.cc/32?img=6"
            status="done"
            isProject
          />
          <InboxItem
            id="MKT-122"
            title="Ассеты для маркетинга"
            subtitle="erin отметил как Дубликат"
            time="1н"
            avatar="https://i.pravatar.cc/32?img=7"
            status="done"
          />
          <InboxItem
            title="Главная страница v3"
            subtitle="Обновление проекта от paco"
            avatar="https://i.pravatar.cc/32?img=8"
            status="todo"
            isProject
          />
        </div>
      </motion.div>

      {/* Detail Panel */}
      <motion.div
        className="flex-1 h-full flex flex-col overflow-hidden"
        style={{ backgroundColor: "#ffffff" }}
        variants={panelVariants}
      >
        {/* Header breadcrumb */}
        <div className="px-5 py-3 border-b border-black/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[#6e6e73]">Разработка</span>
            <span className="text-[#6e6e73]">›</span>
            <span className="text-emerald-600">Spice harvester</span>
            <span className="text-[#6e6e73]">›</span>
            <span className="text-[#424245]">ENG-135</span>
          </div>
          <MoreHorizontal className="w-4 h-4 text-[#6e6e73]" />
        </div>

        {/* Content */}
        <div className="flex-1 p-5 overflow-auto scrollbar-hide">
          <h2 className="text-[#1d1d1f] text-xl font-semibold mb-5">Рефакторинг краулера</h2>

          {/* Code block */}
          <div className="bg-[#f5f5f7] rounded-lg p-4 text-[11px] font-mono mb-5 border border-black/[0.06]">
            <div className="space-y-2">
              <div>
                <span className="text-[#6e6e73]">Комментарий.</span>
                <span className="text-amber-600">documentContent</span>
                <span className="text-[#424245]"> определен неверно. Должен быть </span>
                <span className="text-cyan-600">LazyManyToOne</span>
                <span className="text-[#424245]"> связью.</span>
              </div>
              <div className="mt-3 text-[#6e6e73]">
                {/* The document content that this comment is associated with. */}
              </div>
              <div>
                <span className="text-purple-500">@ManyToOne</span>
                <span className="text-[#424245]">(</span>
                <span className="text-cyan-600">DocumentContent</span>
                <span className="text-[#424245]">,</span>
                <span className="text-amber-600">comments</span>
                <span className="text-[#424245]">,</span>
                <span className="text-amber-600">cascade</span>
                <span className="text-[#424245]">:</span>
                <span className="text-orange-500">true</span>
                <span className="text-[#424245]">,</span>
                <span className="text-amber-600">nullable</span>
                <span className="text-[#424245]">:</span>
                <span className="text-orange-500">false</span>
                <span className="text-[#424245]">)</span>
              </div>
              <div>
                <span className="text-blue-500">public </span>
                <span className="text-amber-600">documentContent</span>
                <span className="text-[#424245]">?: </span>
                <span className="text-cyan-600">DocumentContent</span>
                <span className="text-[#424245]">;</span>
              </div>
              <div className="mt-3 text-[#424245]">
                Тогда мы будем обращаться к
                <span className="text-emerald-600">CachedPromise&lt;DocumentContent&gt;</span>
                , и контент документа будет гидратирован.
              </div>
            </div>
          </div>

          {/* Meta actions */}
          <div className="space-y-2 text-sm mb-5">
            <div className="flex items-center gap-2 text-[#6e6e73] hover:text-[#424245] cursor-pointer transition-colors">
              <Plus className="w-4 h-4" />
              <span>Добавить подзадачи</span>
            </div>
            <div className="flex items-center gap-2 text-[#6e6e73] hover:text-[#424245] cursor-pointer transition-colors">
              <Link2 className="w-4 h-4" />
              <span>Ссылки</span>
            </div>
          </div>

          {/* PR reference */}
          <div className="text-xs text-[#6e6e73] mb-5">
            <span className="text-[#a1a1a6]">#20319</span>
            <span> igor/eng-135 add source to insights slice and segment</span>
          </div>

          {/* Activity */}
          <div className="pt-4 border-t border-black/[0.08]">
            <div className="text-xs text-[#6e6e73] font-medium mb-3 uppercase tracking-wider">Активность</div>
            <div className="space-y-3">
              <ActivityItem
                avatar="https://i.pravatar.cc/24?img=1"
                name="nan"
                action="переместил из"
                from="Бэклог"
                to="В работе"
                time="5 месяцев назад"
              />
              <ActivityItem
                avatar="https://i.pravatar.cc/24?img=2"
                name="alex"
                action="прокомментировал"
                from="эту задачу"
                time="5 месяцев назад"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function NavItem({
  icon: Icon,
  label,
  badge,
  active,
  hasSubmenu,
  color,
}: {
  icon: React.ElementType
  label: string
  badge?: number
  active?: boolean
  hasSubmenu?: boolean
  color?: string
}) {
  return (
    <div
      className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
        active
          ? "bg-white border border-black/[0.06] text-[#1d1d1f] shadow-sm"
          : "text-[#424245] hover:bg-white/60 hover:text-[#1d1d1f]"
      }`}
    >
      <Icon className={`w-4 h-4 ${color || ""}`} />
      <span className="flex-1 text-xs">{label}</span>
      {badge && (
        <span className="bg-[#0071e3] text-white text-[10px] min-w-[18px] h-[18px] flex items-center justify-center rounded-full font-medium px-1">
          {badge}
        </span>
      )}
      {hasSubmenu && <ChevronRight className="w-3 h-3 text-[#6e6e73]" />}
    </div>
  )
}

function InboxItem({
  id,
  title,
  subtitle,
  time,
  avatar,
  status,
  isProject,
  active,
}: {
  id?: string
  title: string
  subtitle?: string
  time?: string
  avatar: string
  status: string
  isProject?: boolean
  active?: boolean
}) {
  const statusColors: Record<string, string> = {
    "in-progress": "bg-yellow-500",
    todo: "bg-[#c7c7cc]",
    bug: "bg-red-500",
    done: "bg-emerald-500",
  }

  return (
    <div
      className={`px-4 py-3 border-b border-black/[0.06] cursor-pointer transition-colors ${
        active ? "bg-[#f0f0f5]" : "hover:bg-[#f5f5f7]"
      }`}
    >
      <div className="flex items-start gap-3">
        <img src={avatar || "/placeholder.svg"} alt="" className="w-8 h-8 rounded-full shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {id && <span className="text-[#6e6e73] text-[10px]">{id}</span>}
            {isProject && <span className="text-violet-500 text-[10px]">Проект</span>}
            <div className={`w-2 h-2 rounded-full ${statusColors[status] || "bg-[#c7c7cc]"}`} />
          </div>
          <p className="text-[#1d1d1f] text-xs truncate leading-tight">{title}</p>
          {subtitle && <p className="text-[#6e6e73] text-[10px] mt-0.5 truncate">{subtitle}</p>}
        </div>
        {time && <span className="text-[#a1a1a6] text-[10px] shrink-0">{time}</span>}
      </div>
    </div>
  )
}

function ActivityItem({
  avatar,
  name,
  action,
  from,
  to,
  time,
}: {
  avatar: string
  name: string
  action: string
  from: string
  to?: string
  time: string
}) {
  return (
    <div className="flex items-start gap-2">
      <img src={avatar || "/placeholder.svg"} alt="" className="w-5 h-5 rounded-full" />
      <div className="flex-1">
        <p className="text-[#424245] text-xs">
          <span className="text-[#1d1d1f]">{name}</span>
          <span className="text-[#6e6e73]"> {action} </span>
          <span className="text-[#424245]">{from}</span>
          {to && (
            <>
              <span className="text-[#6e6e73]"> в </span>
              <span className="text-[#424245]">{to}</span>
            </>
          )}
        </p>
        <p className="text-[#a1a1a6] text-[10px] mt-0.5">{time}</p>
      </div>
    </div>
  )
}
