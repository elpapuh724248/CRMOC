import { useState } from "react";

interface Props {
  onBack: () => void;
}

const canales = [
  { value: "instagram", label: "Instagram", icon: "📸" },
  { value: "whatsapp", label: "WhatsApp", icon: "💬" },
  { value: "facebook", label: "Facebook", icon: "📘" },
  { value: "tienda", label: "Tienda física", icon: "🏪" },
  { value: "otro", label: "Otro", icon: "🔗" },
];

const mediosPago = [
  "Bro-B",
  "Nequi",
  "Daviplata",
  "Transferencia bancaria",
  "Efectivo",
  "Tarjeta crédito",
];

const vendedores = ["VEN-001", "VEN-002", "VEN-003", "VEN-004", "VEN-005"];

function generateOrderNumber() {
  const n = Math.floor(3000 + Math.random() * 1000);
  return `OC-${n}`;
}

export default function VendorForm({ onBack }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber] = useState(generateOrderNumber);

  const [canal, setCanal] = useState("instagram");
  const [whatsapp, setWhatsapp] = useState("");
  const [resumen, setResumen] = useState("");
  const [valorProductos, setValorProductos] = useState("");
  const [tipoEntrega, setTipoEntrega] = useState<"envio" | "tienda">("envio");
  const [valorEnvio, setValorEnvio] = useState("");
  const [modalidadPago, setModalidadPago] = useState<"contado" | "contraentrega">("contado");
  const [medioPago, setMedioPago] = useState("Bro-B");
  const [vendedor, setVendedor] = useState("VEN-003");
  const [observaciones, setObservaciones] = useState("");

  // Step 2 state
  const [clienteNombre, setClienteNombre] = useState("");
  const [clienteDireccion, setClienteDireccion] = useState("");
  const [clienteCiudad, setClienteCiudad] = useState("");
  const [clienteNotas, setClienteNotas] = useState("");

  const handleContraentrega = (val: "contado" | "contraentrega") => {
    setModalidadPago(val);
    if (val === "contraentrega") setValorEnvio("$0");
  };

  const formatMoney = (val: string) => {
    const raw = val.replace(/[^0-9]/g, "");
    if (!raw) return "";
    return "$" + Number(raw).toLocaleString("es-CO");
  };

  const selectedCanal = canales.find((c) => c.value === canal);

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "#FEEAEB" }}>
        <div className="rounded-3xl bg-white border shadow-lg p-10 text-center max-w-sm w-full" style={{ borderColor: "#F5C8CC" }}>
          <div className="text-5xl mb-3">🎊</div>
          <p className="text-xs font-800 uppercase tracking-widest mb-1" style={{ color: "#E8526A" }}>Pedido creado</p>
          <h2 className="text-3xl font-black mb-1" style={{ color: "#E8526A" }}>{orderNumber}</h2>
          <p className="text-sm font-600 mb-6" style={{ color: "#9B6B70" }}>
            El pedido fue generado con éxito. Puedes enviarlo por WhatsApp o copiar el enlace.
          </p>
          <div className="flex flex-col gap-3">
            <button
              className="w-full py-3 rounded-2xl text-sm font-800 flex items-center justify-center gap-2"
              style={{ background: "#25D366", color: "#fff" }}
            >
              <span>💬</span> Enviar por WhatsApp
            </button>
            <button
              className="w-full py-3 rounded-2xl text-sm font-800 border"
              style={{ borderColor: "#F5C8CC", color: "#E8526A" }}
            >
              🔗 Copiar enlace
            </button>
            <button
              onClick={onBack}
              className="w-full py-3 rounded-2xl text-sm font-700"
              style={{ color: "#9B6B70" }}
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-10" style={{ background: "#FEEAEB" }}>
      {/* Header */}
      <header className="px-5 pt-5 pb-3 flex flex-col items-center justify-between">
        <button onClick={onBack} className="p-2 rounded-xl hover:bg-white/60 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2D1B1E" strokeWidth="2.5" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-lg">✨</span>
          <span className="font-black text-lg tracking-wide" style={{ color: "#2D1B1E" }}>OUTFITS CHIMBITAS</span>
        </div>
        <button className="p-2 rounded-xl hover:bg-white/60 transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2D1B1E" strokeWidth="2" strokeLinecap="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
      </header>

      {/* Title */}
      <div className="text-center px-5 pb-4">
        <h1 className="text-2xl font-black" style={{ color: "#2D1B1E" }}>
          {step === 1 ? "Crear pedido" : "Datos del cliente"}{" "}
          <span>🩷</span>
        </h1>
        <p className="text-xs font-600 mt-1" style={{ color: "#9B6B70" }}>
          {step === 1 ? "Registra la venta y genera el enlace para tu cliente" : "Completa la información de entrega del cliente"}
        </p>
        <div className="flex items-center justify-center mt-2">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-700"
            style={{ background: "#FEEAEB", color: "#E8526A", border: "1px solid #F5C8CC" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            Formulario Interno · Vendedor
          </span>
        </div>
      </div>

      <div className="px-4 max-w-lg mx-auto">
        {step === 1 ? (
          <>
            {/* Información de la venta */}
            <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm" style={{ border: "1.5px solid #F5C8CC" }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">🛍️</span>
                <span className="text-sm font-800" style={{ color: "#E8526A" }}>Información de la venta</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Canal */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Canal de venta</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">{selectedCanal?.icon}</div>
                    <select
                      className="w-full rounded-xl border pl-8 pr-3 py-2.5 text-sm font-600 appearance-none"
                      style={{ borderColor: "#F5C8CC", color: "#2D1B1E", background: "white" }}
                      value={canal}
                      onChange={(e) => setCanal(e.target.value)}
                    >
                      {canales.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9B6B70" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>WhatsApp del cliente *</label>
                  <input
                    required
                    type="tel"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="3201234567"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                  />
                </div>

                {/* Resumen */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Resumen de compra</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-xl border px-3 py-2 text-sm font-600 resize-none"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="Vestido negro talla M + top rosado talla S"
                    value={resumen}
                    onChange={(e) => setResumen(e.target.value)}
                  />
                </div>

                {/* Valor productos */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Valor de productos</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="$148,000"
                    value={valorProductos}
                    onChange={(e) => setValorProductos(formatMoney(e.target.value))}
                  />
                </div>
              </div>

              {/* Tipo de entrega */}
              <div className="mt-3">
                <label className="text-xs font-700 block mb-2" style={{ color: "#9B6B70" }}>Tipo de entrega</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTipoEntrega("envio")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-700 transition-all"
                    style={
                      tipoEntrega === "envio"
                        ? { background: "#E8526A", color: "#fff" }
                        : { background: "#FCF0F1", color: "#9B6B70", border: "1px solid #F5C8CC" }
                    }
                  >
                    🚚 Envío
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipoEntrega("tienda")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-700 transition-all"
                    style={
                      tipoEntrega === "tienda"
                        ? { background: "#E8526A", color: "#fff" }
                        : { background: "#FCF0F1", color: "#9B6B70", border: "1px solid #F5C8CC" }
                    }
                  >
                    🏪 Recoge en tienda
                  </button>
                </div>
              </div>

              {/* Valor envío */}
              {tipoEntrega === "envio" && (
                <div className="mt-3">
                  <label className="text-xs font-700 block mb-1" style={{ color: "#9B6B70" }}>Valor del envío</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="$12,000"
                    value={valorEnvio}
                    onChange={(e) => setValorEnvio(formatMoney(e.target.value))}
                  />
                </div>
              )}

              {/* Modalidad pago envío */}
              {tipoEntrega === "envio" && (
                <div className="mt-3">
                  <label className="text-xs font-700 block mb-2" style={{ color: "#9B6B70" }}>Modalidad de pago del envío</label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() => handleContraentrega("contado")}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-700 transition-all"
                      style={
                        modalidadPago === "contado"
                          ? { background: "#E8526A", color: "#fff" }
                          : { background: "#FCF0F1", color: "#9B6B70", border: "1px solid #F5C8CC" }
                      }
                    >
                      💵 Contado
                    </button>
                    <button
                      type="button"
                      onClick={() => handleContraentrega("contraentrega")}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-700 transition-all"
                      style={
                        modalidadPago === "contraentrega"
                          ? { background: "#E8526A", color: "#fff" }
                          : { background: "#FCF0F1", color: "#9B6B70", border: "1px solid #F5C8CC" }
                      }
                    >
                      📦 Contraentrega
                    </button>
                  </div>
                  {modalidadPago === "contraentrega" && (
                    <div
                      className="flex items-start gap-2 p-3 rounded-xl text-xs font-600"
                      style={{ background: "#FFF5F6", color: "#9B6B70", border: "1px solid #F5C8CC" }}
                    >
                      <span>ℹ️</span>
                      Si seleccionas Contraentrega, el valor del envío se pondrá en $0 automáticamente.
                    </div>
                  )}
                </div>
              )}

              {/* Medio de pago + Vendedor */}
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Medio de pago</label>
                  <div className="relative">
                    <select
                      className="w-full rounded-xl border px-3 pr-8 py-2.5 text-sm font-600 appearance-none"
                      style={{ borderColor: "#F5C8CC", color: "#2D1B1E", background: "white" }}
                      value={medioPago}
                      onChange={(e) => setMedioPago(e.target.value)}
                    >
                      {mediosPago.map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9B6B70" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Vendedor</label>
                  <div className="relative">
                    <select
                      className="w-full rounded-xl border px-3 pr-8 py-2.5 text-sm font-600 appearance-none"
                      style={{ borderColor: "#F5C8CC", color: "#2D1B1E", background: "white" }}
                      value={vendedor}
                      onChange={(e) => setVendedor(e.target.value)}
                    >
                      {vendedores.map((v) => <option key={v}>{v}</option>)}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9B6B70" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Observaciones */}
              <div className="mt-3">
                <label className="text-xs font-700 block mb-1" style={{ color: "#9B6B70" }}>
                  Observaciones <span className="font-500">(opcional)</span>
                </label>
                <input
                  className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                  style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                  placeholder="Algún detalle adicional sobre el pedido..."
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                />
              </div>
            </div>

            {/* Order number preview */}
            <div
              className="rounded-2xl p-4 mb-4 flex items-center justify-between"
              style={{ background: "#FDD5D8", border: "1.5px solid #F5C8CC" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌸</span>
                <div>
                  <p className="text-xs font-700" style={{ color: "#E8526A" }}>N.º de pedido: automático</p>
                  <p className="text-2xl font-black" style={{ color: "#E8526A" }}>{orderNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-700 mb-1" style={{ color: "#9B6B70" }}>Estado inicial:</p>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-800"
                  style={{ background: "#E8526A", color: "#fff" }}
                >
                  Pedido generado
                </span>
              </div>
            </div>

            {/* Main CTA */}
            <button
              onClick={() => setStep(2)}
              className="w-full py-4 rounded-2xl text-base font-800 text-white mb-3 flex items-center justify-center gap-2 shadow-md transition-all hover:opacity-90"
              style={{ background: "#E8526A" }}
            >
              <span className="text-lg">＋</span> Crear pedido
            </button>

            {/* Secondary actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                className="py-3 rounded-2xl text-sm font-700 border flex items-center justify-center gap-2 transition-colors hover:bg-white"
                style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
              >
                <span>💬</span> Enviar por WhatsApp
              </button>
              <button
                className="py-3 rounded-2xl text-sm font-700 border flex items-center justify-center gap-2 transition-colors hover:bg-white"
                style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
              >
                <span>🔗</span> Copiar enlace
              </button>
            </div>
          </>
        ) : (
          /* Step 2: Client data */
          <>
            <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm" style={{ border: "1.5px solid #F5C8CC" }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">👤</span>
                <span className="text-sm font-800" style={{ color: "#E8526A" }}>Información del cliente</span>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Nombre completo *</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="Ana María Torres"
                    value={clienteNombre}
                    onChange={(e) => setClienteNombre(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Dirección de envío *</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="Cra 15 # 80-22, Apt 304"
                    value={clienteDireccion}
                    onChange={(e) => setClienteDireccion(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Ciudad</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="Bogotá"
                    value={clienteCiudad}
                    onChange={(e) => setClienteCiudad(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-700" style={{ color: "#9B6B70" }}>Notas adicionales</label>
                  <input
                    className="w-full rounded-xl border px-3 py-2.5 text-sm font-600"
                    style={{ borderColor: "#F5C8CC", color: "#2D1B1E" }}
                    placeholder="Tocar timbre, no llamar..."
                    value={clienteNotas}
                    onChange={(e) => setClienteNotas(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div
              className="rounded-2xl p-4 mb-4 flex items-center justify-between"
              style={{ background: "#FDD5D8", border: "1.5px solid #F5C8CC" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌸</span>
                <div>
                  <p className="text-xs font-700" style={{ color: "#E8526A" }}>N.º de pedido</p>
                  <p className="text-2xl font-black" style={{ color: "#E8526A" }}>{orderNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-600 mb-0.5" style={{ color: "#9B6B70" }}>Total</p>
                <p className="text-base font-black" style={{ color: "#2D1B1E" }}>{valorProductos || "$0"}</p>
              </div>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="w-full py-4 rounded-2xl text-base font-800 text-white mb-3 flex items-center justify-center gap-2 shadow-md transition-all hover:opacity-90"
              style={{ background: "#E8526A" }}
            >
              ✅ Confirmar pedido
            </button>
            <button
              onClick={() => setStep(1)}
              className="w-full py-3 rounded-2xl text-sm font-700 border"
              style={{ borderColor: "#F5C8CC", color: "#9B6B70" }}
            >
              ← Volver al paso 1
            </button>
          </>
        )}

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-800"
              style={{ background: "#E8526A", color: "#fff" }}
            >
              1
            </div>
            <span className="text-xs font-600" style={{ color: "#9B6B70" }}>Paso 1 de 2 · Vendedor</span>
          </div>
          <div className="w-8 h-px" style={{ background: "#F5C8CC" }} />
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-800"
            style={step === 2 ? { background: "#E8526A", color: "#fff" } : { background: "#F5C8CC", color: "#9B6B70" }}
          >
            2
          </div>
        </div>
      </div>
    </div>
  );
}
