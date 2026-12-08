import { useMemo, useState } from "react";

export type CrmSection = "orders" | "inventory" | "pipeline" | "messages";

interface Props {
  initialSection: CrmSection;
  onBack: () => void;
}

const colors = {
  pink: "#E8526A",
  pale: "#FEEAEB",
  border: "#F5C8CC",
  ink: "#2D1B1E",
  muted: "#9B6B70",
};

const nav: { id: CrmSection; label: string; path: string }[] = [
  { id: "orders", label: "Pedidos", path: "M3 6h18M6 6l1 14h10l1-14M9 10v6m6-6v6" },
  { id: "inventory", label: "Inventario", path: "M4 7l8-4 8 4-8 4-8-4Zm0 0v10l8 4 8-4V7m-8 4v10" },
  { id: "pipeline", label: "Pipeline", path: "M5 4h14v4H5V4Zm2 6h10v4H7v-4Zm3 6h4v4h-4v-4Z" },
  { id: "messages", label: "Clientes", path: "M21 11.5a8.4 8.4 0 0 1-9 8.5 9.8 9.8 0 0 1-4-.8L3 21l1.7-4.4A8.7 8.7 0 1 1 21 11.5Z" },
];

const orders = [
  { id: "OC-3284", client: "Sofía Ramírez", item: "Vestido Siena · M", date: "Hoy, 10:24", status: "En preparación", step: 2, total: "$148.000" },
  { id: "OC-3281", client: "Laura Vélez", item: "Set Alma · S", date: "Hoy, 09:12", status: "En camino", step: 3, total: "$189.000" },
  { id: "OC-3276", client: "Daniela Cruz", item: "Top Ámbar · L", date: "Ayer, 16:48", status: "Entregado", step: 4, total: "$92.000" },
  { id: "OC-3272", client: "Mariana Gil", item: "Jean Aurora · 10", date: "Ayer, 14:20", status: "Pedido recibido", step: 1, total: "$164.000" },
];

const products = [
  { name: "Vestido Siena", sku: "VES-014", category: "Vestidos", stock: 18, price: "$148.000", color: "#F4B7C0" },
  { name: "Set Alma", sku: "SET-008", category: "Conjuntos", stock: 7, price: "$189.000", color: "#D9CEF5" },
  { name: "Top Ámbar", sku: "TOP-021", category: "Tops", stock: 4, price: "$92.000", color: "#F8D7B5" },
  { name: "Jean Aurora", sku: "JEA-010", category: "Jeans", stock: 22, price: "$164.000", color: "#BCD7E8" },
  { name: "Falda Mía", sku: "FAL-006", category: "Faldas", stock: 0, price: "$119.000", color: "#E4C6CD" },
  { name: "Blazer Rosa", sku: "BLA-003", category: "Chaquetas", stock: 11, price: "$218.000", color: "#EFB6C5" },
];

const initialPipeline = [
  { id: 1, name: "Valentina R.", product: "Vestido Siena", value: "$148.000", stage: 0, initials: "VR" },
  { id: 2, name: "Camila Soto", product: "Set Alma", value: "$189.000", stage: 0, initials: "CS" },
  { id: 3, name: "Sara Mejía", product: "Jean Aurora", value: "$164.000", stage: 1, initials: "SM" },
  { id: 4, name: "Paula Díaz", product: "Blazer Rosa", value: "$218.000", stage: 2, initials: "PD" },
  { id: 5, name: "Luisa Mora", product: "Top Ámbar", value: "$92.000", stage: 3, initials: "LM" },
];

const contacts = [
  { id: 1, name: "Sofía Ramírez", preview: "¿Mi pedido sale hoy?", time: "10:42", initials: "SR", unread: 2 },
  { id: 2, name: "Laura Vélez", preview: "Muchas gracias", time: "09:18", initials: "LV", unread: 0 },
  { id: 3, name: "Mariana Gil", preview: "Quiero confirmar la talla", time: "Ayer", initials: "MG", unread: 1 },
  { id: 4, name: "Daniela Cruz", preview: "Recibido, me encantó", time: "Ayer", initials: "DC", unread: 0 },
];

function Icon({ path, size = 20 }: { path: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="bg-white rounded-2xl p-4 min-w-0" style={{ border: `1px solid ${colors.border}` }}>
      <p className="text-[11px] font-800 uppercase tracking-wider truncate" style={{ color: colors.muted }}>{label}</p>
      <p className="text-2xl font-black mt-1" style={{ color: colors.ink }}>{value}</p>
      <p className="text-xs font-700 mt-1" style={{ color: colors.pink }}>{note}</p>
    </div>
  );
}

export default function CrmDashboard({ initialSection, onBack }: Props) {
  const [section, setSection] = useState<CrmSection>(initialSection);
  const [search, setSearch] = useState("");
  const [pipeline, setPipeline] = useState(initialPipeline);
  const [activeContact, setActiveContact] = useState(1);
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);

  const filteredProducts = useMemo(
    () => products.filter((product) => `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  const advanceLead = (id: number) => {
    setPipeline((current) => current.map((lead) => lead.id === id ? { ...lead, stage: Math.min(3, lead.stage + 1) } : lead));
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setSentMessages((current) => [...current, message.trim()]);
    setMessage("");
  };

  const title = {
    orders: ["Seguimiento de pedidos", "Controla cada entrega desde un solo lugar"],
    inventory: ["Catálogo e inventario", "Productos, precios y existencias disponibles"],
    pipeline: ["Pipeline de ventas", "Convierte conversaciones en clientas felices"],
    messages: ["Comunicación con clientes", "Responde y acompaña cada conversación"],
  }[section];

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex" style={{ background: colors.pale, color: colors.ink }}>
      <aside className="hidden lg:flex w-64 flex-col justify-between p-5 shrink-0">
        <div>
          <button onClick={onBack} className="flex items-center gap-3 px-2 py-2 mb-8 text-left">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm" style={{ color: colors.pink }}>
              <Icon path="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
            </div>
            <div>
              <p className="font-black text-sm leading-tight tracking-wide">OUTFITS</p>
              <p className="font-black text-sm leading-tight tracking-wide" style={{ color: colors.pink }}>CHIMBITAS</p>
            </div>
          </button>
          <p className="text-[10px] font-900 uppercase tracking-[.18em] px-3 mb-3" style={{ color: colors.muted }}>Gestión de tienda</p>
          <nav className="space-y-2">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => { setSection(item.id); setSearch(""); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-800 transition-all"
                style={section === item.id ? { background: colors.pink, color: "white", boxShadow: "0 8px 20px rgba(232,82,106,.22)" } : { color: colors.muted }}
              >
                <Icon path={item.path} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="bg-white rounded-2xl p-4" style={{ border: `1px solid ${colors.border}` }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black" style={{ background: colors.pale, color: colors.pink }}>MG</div>
            <div className="min-w-0">
              <p className="text-sm font-800 truncate">María Gómez</p>
              <p className="text-[11px] font-600" style={{ color: colors.muted }}>Administradora</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 bg-white lg:rounded-l-[32px] lg:my-3 lg:mr-3 lg:shadow-[0_12px_40px_rgba(93,47,55,.08)] min-w-0 overflow-y-auto">
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur px-4 md:px-7 pt-5 pb-4 border-b" style={{ borderColor: "#F9E5E7" }}>
          <div className="flex items-center justify-between gap-3">
            <button onClick={onBack} className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: colors.pale, color: colors.pink }}>
              <Icon path="M19 12H5m6-6-6 6 6 6" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl md:text-2xl font-black truncate">{title[0]}</h1>
              <p className="text-xs md:text-sm font-600 truncate" style={{ color: colors.muted }}>{title[1]}</p>
            </div>
            <button className="w-10 h-10 rounded-xl flex items-center justify-center relative" style={{ background: colors.pale, color: colors.pink }}>
              <Icon path="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M10 21h4" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#E8526A] border-2 border-white" />
            </button>
          </div>
          <nav className="lg:hidden flex gap-2 overflow-x-auto pt-4 pb-1">
            {nav.map((item) => (
              <button key={item.id} onClick={() => setSection(item.id)} className="shrink-0 px-3 py-2 rounded-xl text-xs font-800" style={section === item.id ? { background: colors.pink, color: "white" } : { background: colors.pale, color: colors.muted }}>
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        <div className="p-4 md:p-7">
          {section === "orders" && (
            <section>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
                <Stat label="Pedidos activos" value="24" note="+6 esta semana" />
                <Stat label="En preparación" value="8" note="3 salen hoy" />
                <Stat label="En camino" value="11" note="Todo al día" />
                <Stat label="Entregados" value="186" note="96% a tiempo" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-between mb-4">
                <div className="relative max-w-sm flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.muted }}><Icon path="m21 21-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" size={17} /></span>
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar pedido o cliente..." className="w-full rounded-xl border py-2.5 pl-10 pr-3 text-sm font-600" style={{ borderColor: colors.border }} />
                </div>
                <button className="rounded-xl px-4 py-2.5 text-sm font-800 text-white" style={{ background: colors.pink }}>+ Nuevo pedido</button>
              </div>
              <div className="space-y-3">
                {orders.filter((order) => `${order.id} ${order.client}`.toLowerCase().includes(search.toLowerCase())).map((order) => (
                  <article key={order.id} className="rounded-2xl border p-4 md:p-5 hover:shadow-sm transition-shadow" style={{ borderColor: colors.border }}>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-3 md:w-56">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-xs shrink-0" style={{ background: colors.pale, color: colors.pink }}>{order.client.split(" ").map((word) => word[0]).join("")}</div>
                        <div className="min-w-0"><p className="font-900 text-sm">{order.client}</p><p className="text-xs font-600" style={{ color: colors.muted }}>{order.id} · {order.item}</p></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center">
                          {[1, 2, 3, 4].map((step, index) => <div key={step} className="flex items-center flex-1 last:flex-none"><span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: step <= order.step ? colors.pink : colors.border }} />{index < 3 && <span className="h-0.5 flex-1" style={{ background: step < order.step ? colors.pink : colors.border }} />}</div>)}
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] font-700" style={{ color: colors.muted }}><span>Recibido</span><span>Preparando</span><span>En camino</span><span>Entregado</span></div>
                      </div>
                      <div className="md:text-right md:w-28"><p className="font-black text-sm">{order.total}</p><p className="text-[11px] font-600" style={{ color: colors.muted }}>{order.date}</p></div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {section === "inventory" && (
            <section>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
                <Stat label="Productos" value="84" note="6 categorías" />
                <Stat label="Unidades" value="326" note="+42 este mes" />
                <Stat label="Stock bajo" value="7" note="Requieren atención" />
                <Stat label="Agotados" value="3" note="Actualizar pronto" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-between mb-5">
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar producto, SKU o categoría..." className="max-w-sm w-full rounded-xl border px-4 py-2.5 text-sm font-600" style={{ borderColor: colors.border }} />
                <button className="rounded-xl px-4 py-2.5 text-sm font-800 text-white" style={{ background: colors.pink }}>+ Agregar producto</button>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <article key={product.sku} className="rounded-2xl border overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all" style={{ borderColor: colors.border }}>
                    <div className="h-28 relative flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${product.color}, #fff1f2)` }}>
                      <Icon path="M9 4 7 7 3 8.5l2 4V21h14v-8.5l2-4L17 7l-2-3c-1.4 1.4-4.6 1.4-6 0Z" size={40} />
                      <span className="absolute top-3 right-3 bg-white/90 rounded-full px-2.5 py-1 text-[10px] font-900" style={{ color: product.stock === 0 ? colors.pink : colors.ink }}>{product.stock === 0 ? "Agotado" : `${product.stock} uds.`}</span>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between gap-3"><div><h3 className="font-black">{product.name}</h3><p className="text-xs font-600" style={{ color: colors.muted }}>{product.category} · {product.sku}</p></div><p className="font-black text-sm">{product.price}</p></div>
                      <div className="mt-4 h-1.5 rounded-full overflow-hidden" style={{ background: colors.pale }}><div className="h-full rounded-full" style={{ width: `${Math.min(100, product.stock * 4)}%`, background: product.stock < 5 ? colors.pink : "#68B99A" }} /></div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {section === "pipeline" && (
            <section>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
                <Stat label="Oportunidades" value="18" note="$2.8M potencial" />
                <Stat label="Conversión" value="32%" note="+4% este mes" />
                <Stat label="En seguimiento" value="7" note="2 para hoy" />
                <Stat label="Ventas cerradas" value="26" note="$4.1M este mes" />
              </div>
              <div className="flex justify-between items-center mb-5"><p className="text-sm font-700" style={{ color: colors.muted }}>Haz clic en avanzar para mover una oportunidad</p><button className="rounded-xl px-4 py-2.5 text-sm font-800 text-white" style={{ background: colors.pink }}>+ Oportunidad</button></div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
                {["Nuevo interés", "Contactada", "Negociación", "Venta cerrada"].map((stage, stageIndex) => (
                  <div key={stage} className="rounded-2xl p-3 min-h-72" style={{ background: stageIndex === 3 ? "#FFF5F6" : "#FCF7F8" }}>
                    <div className="flex justify-between items-center px-1 mb-3"><h3 className="font-900 text-sm">{stage}</h3><span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-900" style={{ background: colors.pale, color: colors.pink }}>{pipeline.filter((lead) => lead.stage === stageIndex).length}</span></div>
                    <div className="space-y-3">
                      {pipeline.filter((lead) => lead.stage === stageIndex).map((lead) => (
                        <article key={lead.id} className="bg-white rounded-xl border p-3 shadow-sm" style={{ borderColor: colors.border }}>
                          <div className="flex gap-2.5 items-center"><div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black" style={{ background: colors.pale, color: colors.pink }}>{lead.initials}</div><div className="min-w-0"><p className="text-sm font-900 truncate">{lead.name}</p><p className="text-[11px] font-600 truncate" style={{ color: colors.muted }}>{lead.product}</p></div></div>
                          <div className="flex justify-between items-center mt-3"><span className="text-xs font-black">{lead.value}</span>{stageIndex < 3 && <button onClick={() => advanceLead(lead.id)} className="text-[10px] font-900 px-2 py-1 rounded-lg" style={{ background: colors.pale, color: colors.pink }}>Avanzar →</button>}</div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {section === "messages" && (
            <section className="rounded-2xl border overflow-hidden h-[calc(100vh-175px)] min-h-[520px] flex" style={{ borderColor: colors.border }}>
              <div className="w-full sm:w-72 lg:w-80 border-r shrink-0" style={{ borderColor: colors.border }}>
                <div className="p-4 border-b" style={{ borderColor: colors.border }}><input placeholder="Buscar conversación..." className="w-full rounded-xl border px-3 py-2.5 text-sm" style={{ borderColor: colors.border }} /></div>
                {contacts.map((contact) => (
                  <button key={contact.id} onClick={() => setActiveContact(contact.id)} className="w-full p-4 flex gap-3 text-left border-b transition-colors" style={{ borderColor: "#F9E5E7", background: activeContact === contact.id ? colors.pale : "white" }}>
                    <div className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-xs font-black" style={{ background: activeContact === contact.id ? "white" : colors.pale, color: colors.pink }}>{contact.initials}</div>
                    <div className="min-w-0 flex-1"><div className="flex justify-between gap-2"><p className="text-sm font-900 truncate">{contact.name}</p><span className="text-[10px] font-600" style={{ color: colors.muted }}>{contact.time}</span></div><div className="flex justify-between"><p className="text-xs font-600 truncate" style={{ color: colors.muted }}>{contact.preview}</p>{contact.unread > 0 && <span className="w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center" style={{ background: colors.pink }}>{contact.unread}</span>}</div></div>
                  </button>
                ))}
              </div>
              <div className="hidden sm:flex flex-1 flex-col min-w-0">
                <div className="px-5 py-3.5 border-b flex items-center justify-between" style={{ borderColor: colors.border }}><div><p className="font-900 text-sm">Sofía Ramírez</p><p className="text-[11px] font-700 text-[#55A987]">En línea · Pedido OC-3284</p></div><button className="text-xs font-800 px-3 py-2 rounded-xl" style={{ background: colors.pale, color: colors.pink }}>Ver cliente</button></div>
                <div className="flex-1 overflow-y-auto p-5 space-y-4" style={{ background: "#FFFAFA" }}>
                  <div className="max-w-xs bg-white border rounded-2xl rounded-bl-md p-3 text-sm font-600" style={{ borderColor: colors.border }}>Hola, quisiera saber si mi pedido sale hoy.<p className="text-[10px] text-right mt-1" style={{ color: colors.muted }}>10:40</p></div>
                  <div className="max-w-xs ml-auto rounded-2xl rounded-br-md p-3 text-sm font-600 text-white" style={{ background: colors.pink }}>¡Hola, Sofía! Sí, tu pedido está en preparación y sale esta tarde. Te enviaremos la guía por aquí.<p className="text-[10px] text-right mt-1 text-white/70">10:41</p></div>
                  <div className="max-w-xs bg-white border rounded-2xl rounded-bl-md p-3 text-sm font-600" style={{ borderColor: colors.border }}>Perfecto, ¿me confirmas cuando esté en camino?<p className="text-[10px] text-right mt-1" style={{ color: colors.muted }}>10:42</p></div>
                  {sentMessages.map((text, index) => <div key={index} className="max-w-xs ml-auto rounded-2xl rounded-br-md p-3 text-sm font-600 text-white" style={{ background: colors.pink }}>{text}<p className="text-[10px] text-right mt-1 text-white/70">Ahora</p></div>)}
                </div>
                <div className="p-4 border-t flex gap-2" style={{ borderColor: colors.border }}><input value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }} placeholder="Escribe un mensaje..." className="flex-1 rounded-xl border px-4 py-2.5 text-sm" style={{ borderColor: colors.border }} /><button onClick={sendMessage} className="w-11 h-11 rounded-xl text-white flex items-center justify-center" style={{ background: colors.pink }}><Icon path="m22 2-7 20-4-9-9-4 20-7Zm-11 11 4-4" /></button></div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
