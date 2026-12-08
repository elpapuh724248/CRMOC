import type { Page } from "../App"

interface Props {
  onNavigate: (p: Page) => void
}

export default function Home({ onNavigate }: Props) {
  return (
    <div className="min-h-screen flex" style={{ background: "#FEEAEB" }}>
      {/* Left pink side */}
      <aside className="hidden md:flex flex-col justify-between px-8 py-10 w-64 flex-shrink-0">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-10">
            <span className="text-xl">✨</span>
            <span
              className="font-black text-sm tracking-widest uppercase"
              style={{ color: "#2D1B1E" }}
            >
              Outfits
              <br />
              Chimbitas
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <p
                className="text-xs font-800 uppercase tracking-widest mb-1"
                style={{ color: "#E8526A" }}
              >
                Clientes activos
              </p>
              <p className="text-3xl font-black" style={{ color: "#2D1B1E" }}>
                2,847
              </p>
            </div>
            <div>
              <p
                className="text-xs font-800 uppercase tracking-widest mb-1"
                style={{ color: "#E8526A" }}
              >
                Pedidos hoy
              </p>
              <p className="text-3xl font-black" style={{ color: "#2D1B1E" }}>
                58
              </p>
            </div>
            <div>
              <p
                className="text-xs font-800 uppercase tracking-widest mb-1"
                style={{ color: "#E8526A" }}
              >
                Satisfacción
              </p>
              <p className="text-3xl font-black" style={{ color: "#2D1B1E" }}>
                96%
              </p>
            </div>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="relative h-32">
          <div
            className="absolute bottom-8 left-10 w-14 h-14 rounded-full opacity-20"
            style={{ background: "#2D1B1E" }}
          />
        </div>
      </aside>

      {/* Center white panel */}
      <main
        className="flex-1 flex flex-col items-center justify-center px-6 py-10 shadow-xl"
        style={{ background: "#ffffff", minHeight: "100vh" }}
      >
        {/* Mobile logo */}
        <div className="md:hidden flex items-center gap-2 mb-8">
          <span className="text-xl">✨</span>
          <span
            className="font-black text-lg tracking-wide"
            style={{ color: "#2D1B1E" }}
          >
            OUTFITS CHIMBITAS
          </span>
        </div>

        <div className="w-full max-w-xl">
          {/* Title */}
          <div className="text-center mb-8">
            <h1
              className="text-3xl font-black leading-tight mb-2"
              style={{ color: "#2D1B1E" }}
            >
              Bienvenido a outfits chimbitas✨
            </h1>
            <p className="text-sm font-600" style={{ color: "#9B6B70" }}>
              Inicia sesión o regístrate según tu perfil
            </p>
          </div>

          {/* Role selection */}
          <div className="flex flex-col gap-3 mb-6">
            <p
              className="text-xs font-800 uppercase tracking-widest text-center"
              style={{ color: "#9B6B70" }}
            >
              Selecciona tu perfil
            </p>

            {/* Cliente button */}
            <button
              onClick={() => onNavigate("user-form")}
              className="group w-full rounded-2xl p-5 text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden"
              style={{ background: "#FEEAEB", border: "1.5px solid #F5C8CC" }}
            >
              <div
                className="absolute -top-3 -right-3 w-16 h-16 rounded-full opacity-20"
                style={{ background: "#E8526A" }}
              />
              <div className="relative flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl bg-white shadow-sm flex-shrink-0">
                  🛍️
                </div>
                <div className="flex-1">
                  <h3
                    className="text-base font-black mb-0.5"
                    style={{ color: "#2D1B1E" }}
                  >
                    Soy cliente
                  </h3>
                  <p className="text-xs font-600" style={{ color: "#9B6B70" }}>
                    Crea tu pedido y elige cómo recibirlo
                  </p>
                </div>
                <span
                  className="text-lg group-hover:translate-x-1 transition-transform"
                  style={{ color: "#E8526A" }}
                >
                  →
                </span>
              </div>
            </button>

            {/* Vendedor button */}
            <button
              onClick={() => onNavigate("vendor-form")}
              className="group w-full rounded-2xl p-5 text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden"
              style={{ background: "#FEEAEB", border: "1.5px solid #F5C8CC" }}
            >
              <div
                className="absolute -top-3 -right-3 w-16 h-16 rounded-full opacity-20"
                style={{ background: "#7C60C8" }}
              />
              <div className="relative flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl bg-white shadow-sm flex-shrink-0">
                  🏪
                </div>
                <div className="flex-1">
                  <h3
                    className="text-base font-black mb-0.5"
                    style={{ color: "#2D1B1E" }}
                  >
                    Soy vendedor
                  </h3>
                  <p className="text-xs font-600" style={{ color: "#9B6B70" }}>
                    Crea pedidos y gestiona tu tienda
                  </p>
                </div>
                <span
                  className="text-lg group-hover:translate-x-1 transition-transform"
                  style={{ color: "#E8526A" }}
                >
                  →
                </span>
              </div>
            </button>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px" style={{ background: "#F5C8CC" }} />
              <p
                className="text-xs font-800 uppercase tracking-widest"
                style={{ color: "#9B6B70" }}
              >
                Centro de gestión
              </p>
              <div className="flex-1 h-px" style={{ background: "#F5C8CC" }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  page: "orders" as const,
                  title: "Pedidos",
                  detail: "Seguimiento en vivo",
                  icon: "M3 6h18M6 6l1 14h10l1-14M9 10v6m6-6v6",
                },
                {
                  page: "inventory" as const,
                  title: "Inventario",
                  detail: "Catálogo y existencias",
                  icon: "M4 7l8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7m-8 4v10",
                },
                {
                  page: "pipeline" as const,
                  title: "Pipeline",
                  detail: "Oportunidades de venta",
                  icon: "M5 4h14v4H5V4Zm2 6h10v4H7v-4Zm3 6h4v4h-4v-4Z",
                },
                {
                  page: "messages" as const,
                  title: "Clientes",
                  detail: "Mensajes y atención",
                  icon: "M21 11.5a8.4 8.4 0 0 1-9 8.5 9.8 9.8 0 0 1-4-.8L3 21l1.7-4.4A8.7 8.7 0 1 1 21 11.5Z",
                },
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className="group rounded-2xl p-4 text-left bg-white transition-all hover:-translate-y-0.5 hover:shadow-md"
                  style={{ border: "1.5px solid #F5C8CC" }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: "#FEEAEB", color: "#E8526A" }}
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={item.icon} />
                    </svg>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3
                        className="text-sm font-black"
                        style={{ color: "#2D1B1E" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-[11px] font-600"
                        style={{ color: "#9B6B70" }}
                      >
                        {item.detail}
                      </p>
                    </div>
                    <span
                      className="text-sm transition-transform group-hover:translate-x-1"
                      style={{ color: "#E8526A" }}
                    >
                      →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: "#F5C8CC" }} />
            <span className="text-xs font-600" style={{ color: "#9B6B70" }}>
              o
            </span>
            <div className="flex-1 h-px" style={{ background: "#F5C8CC" }} />
          </div>

          {/* Sign in block */}
          <div
            className="rounded-2xl p-5 mb-6"
            style={{ background: "#FEEAEB", border: "1.5px solid #F5C8CC" }}
          >
            <p
              className="text-xs font-800 uppercase tracking-widest mb-4 text-center"
              style={{ color: "#9B6B70" }}
            >
              Iniciar sesión
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  className="text-xs font-700"
                  style={{ color: "#9B6B70" }}
                >
                  Correo electrónico
                </label>
                <input
                  type="email"
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-600 bg-white"
                  style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                  placeholder="tu@correo.com"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  className="text-xs font-700"
                  style={{ color: "#9B6B70" }}
                >
                  Contraseña
                </label>
                <input
                  type="password"
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-600 bg-white"
                  style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                  placeholder="••••••••"
                />
              </div>
              <button
                className="w-full py-3 rounded-2xl text-sm font-800 text-white shadow-sm transition-all hover:opacity-90 mt-1"
                style={{ background: "#E8526A" }}
              >
                Iniciar sesión
              </button>
            </div>
            <p
              className="text-center text-xs font-600 mt-3"
              style={{ color: "#9B6B70" }}
            >
              ¿Olvidaste tu contraseña?{" "}
              <span
                className="font-800 cursor-pointer"
                style={{ color: "#E8526A" }}
              >
                Recupérala aquí
              </span>
            </p>
          </div>

          <p
            className="text-center text-xs font-600"
            style={{ color: "#9B6B70" }}
          >
            ¿No tienes cuenta?{" "}
            <span
              className="font-800 cursor-pointer"
              style={{ color: "#E8526A" }}
            >
              Regístrate gratis
            </span>
          </p>
        </div>
      </main>

      {/* Right pink side */}
      <aside className="hidden md:flex flex-col justify-between px-8 py-10 w-64 flex-shrink-0">
        {/* Decorative blobs */}
        <div className="relative h-32">
          <div
            className="absolute bottom-0 right-0 w-24 h-24 rounded-full opacity-30"
            style={{ background: "#E8526A" }}
          />
          <div
            className="absolute bottom-8 right-10 w-14 h-14 rounded-full opacity-20"
            style={{ background: "#2D1B1E" }}
          />
        </div>
      </aside>
    </div>
  )
}
