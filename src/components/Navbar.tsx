import Icon from "@/components/ui/icon"

export function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-black/[0.08]"
      style={{
        background: "rgba(255,255,255,0.82)",
        backdropFilter: "saturate(180%) blur(20px)",
        WebkitBackdropFilter: "saturate(180%) blur(20px)",
      }}
    >
      <div className="w-full flex justify-center px-6 py-0">
        <div className="w-full max-w-5xl flex items-center justify-between h-12">
          <div className="flex items-center gap-2">
            <Icon name="CirclePower" size={18} className="text-[#1d1d1f]" />
            <span className="text-[#1d1d1f] font-semibold text-[15px] tracking-tight">Orbit</span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            {["Продукт", "Ресурсы", "Тарифы", "Клиенты", "Контакты"].map((item) => (
              <a key={item} href="#" className="text-[13px] text-[#424245] hover:text-[#1d1d1f] transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="text-[13px] text-[#424245] hover:text-[#1d1d1f] transition-colors">
              Войти
            </a>
            <a
              href="#"
              className="text-[13px] text-white bg-[#0071e3] hover:bg-[#0077ed] px-3.5 py-1.5 rounded-full transition-colors font-medium"
            >
              Регистрация
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
