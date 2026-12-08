import { useState, type ReactNode } from "react"

interface Props {
  onBack: () => void
}

type IconName = "alert" | "bag" | "bell" | "card" | "check" | "clock" | "document" | "info" | "lock" | "person" | "pin" | "shield" | "shirt" | "tag" | "truck" | "wallet" | "whatsapp"

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    alert: (
      <>
        <path d="M12 4 3 20h18L12 4Z" />
        <path d="M12 9v5M12 17h.01" />
      </>
    ),
    bag: (
      <>
        <rect x="5" y="7" width="14" height="14" rx="2" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" />
        <path d="M14 20h-4" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    document: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 3v3h6V3M9 11h6M9 15h6" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c0-4 3.1-7 7-7s7 3 7 7" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6l8-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    shirt: <path d="m8 4-5 3 3 5 2-1v9h8v-9l2 1 3-5-5-3a4 4 0 0 1-8 0Z" />,
    tag: (
      <>
        <path d="M4 4h7l9 9-7 7-9-9V4Z" />
        <circle cx="8" cy="8" r="1" />
      </>
    ),
    truck: (
      <>
        <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 6h15v14H6a2 2 0 0 1-2-2V6Z" />
        <path d="M4 8h15M15 12h6v5h-6a2.5 2.5 0 0 1 0-5Z" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" />
        <path d="M9 8.5c.5 3 2 4.5 5 5" />
      </>
    ),
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const orderNumber = "OC-3204"
const cities = [
  "Bogotá",
  "Medellín",
  "Cali",
  "Barranquilla",
  "Cartagena",
  "Otra ciudad",
]

function SummaryItem({
  icon,
  label,
  children,
}: {
  icon: IconName
  label: string
  children: ReactNode
}) {
  return (
    <div
      className="grid grid-cols-[18px_1fr] gap-2 border-b pb-3 last:border-b-0"
      style={{ borderColor: "#F2E5E8" }}
    >
      <span style={{ color: "#F43C69" }}>
        <Icon name={icon} size={16} />
      </span>
      <div>
        <p className="text-[10px] font-800" style={{ color: "#2D2528" }}>
          {label}
        </p>
        <div
          className="mt-1 text-[10px] font-600 leading-relaxed"
          style={{ color: "#3F383A" }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function InputField({
  label,
  required,
  className = "",
  children,
}: {
  label: string
  required?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <label className={`flex flex-col gap-1 ${className}`}>
      <span className="text-[10px] font-800" style={{ color: "#373033" }}>
        {label} {required && <span style={{ color: "#F43C69" }}>*</span>}
      </span>
      {children}
    </label>
  )
}

export default function UserForm({ onBack }: Props) {
  const [name, setName] = useState("")
  const [document, setDocument] = useState("")
  const [email, setEmail] = useState("")
  const [city, setCity] = useState("")
  const [address, setAddress] = useState("")
  const [neighborhood, setNeighborhood] = useState("")
  const [details, setDetails] = useState("")
  const [terms, setTerms] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const [reported, setReported] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const canSubmit =
    name.trim().length >= 3 &&
    document.trim().length >= 5 &&
    /.+@.+\..+/.test(email) &&
    city &&
    address.trim().length >= 5 &&
    neighborhood.trim().length >= 2 &&
    terms &&
    privacy &&
    !reported

  if (submitted) {
    return (
      <main
        className="min-h-screen flex items-center justify-center p-4"
        style={{ background: "#FEEAEB" }}
      >
        <section
          className="w-full max-w-md rounded-[26px] border bg-white p-8 text-center shadow-[0_18px_60px_rgba(98,46,56,0.13)]"
          style={{ borderColor: "#F3DDE2" }}
        >
          <div
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full text-white"
            style={{ background: "#F43C69" }}
          >
            <Icon name="check" size={34} />
          </div>
          <p
            className="text-xs font-800 uppercase tracking-[0.16em]"
            style={{ color: "#F43C69" }}
          >
            Datos recibidos
          </p>
          <h1 className="mt-2 text-3xl font-900" style={{ color: "#292326" }}>
            ¡Tu pedido continúa!
          </h1>
          <p
            className="mt-3 text-sm font-600 leading-relaxed"
            style={{ color: "#7D7074" }}
          >
            Gracias, {name}. Recibimos tus datos para el pedido{" "}
            <strong>{orderNumber}</strong>. Te enviaremos la confirmación por
            correo.
          </p>
          <button
            onClick={onBack}
            className="mt-6 w-full rounded-xl py-3 text-sm font-800 text-white"
            style={{ background: "#F43C69" }}
          >
            Volver al inicio
          </button>
        </section>
      </main>
    )
  }

  const inputClass =
    "h-9 w-full rounded-lg border bg-white px-3 text-[11px] font-600 placeholder:text-[#A99DA0]"

  return (
    <div className="min-h-screen p-0 sm:p-3" style={{ background: "#FEEAEB" }}>
      <main
        className="mx-auto min-h-screen w-full max-w-[760px] rounded-none border bg-white px-3 pb-3 shadow-[0_0_40px_rgba(94,43,54,0.08)] sm:min-h-0 sm:rounded-[22px] sm:px-4"
        style={{ borderColor: "#F1E1E4" }}
      >
        <header
          className="relative flex h-14 items-center justify-center border-b"
          style={{ borderColor: "#F7CED6" }}
        >
          <button
            onClick={onBack}
            className="absolute left-0 rounded-lg px-2 py-1 text-[10px] font-800 sm:left-1"
            style={{ color: "#A78990" }}
            aria-label="Volver"
          >
            Volver
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl" style={{ color: "#E9B800" }}>
              ✦
            </span>
            <span
              className="font-serif text-lg tracking-[0.06em] sm:text-xl"
              style={{ color: "#292326" }}
            >
              OUTFITS CHIMBITAS
            </span>
          </div>
        </header>

        <section className="grid grid-cols-[auto_1fr] items-center gap-3 py-3 sm:grid-cols-[auto_1fr_190px]">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: "#FFF0F4", color: "#F43C69" }}
          >
            <Icon name="document" size={27} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1
                className="text-lg font-900 sm:text-xl"
                style={{ color: "#292326" }}
              >
                Completa tus datos
              </h1>
              <span style={{ color: "#F6A4B8" }}>♡</span>
            </div>
            <p className="text-[10px] font-600" style={{ color: "#706568" }}>
              Ya registramos tu pedido. Solo faltan algunos datos tuyos para
              continuar con el proceso.
            </p>
          </div>
          <div
            className="col-span-2 flex items-center gap-2 rounded-xl border px-3 py-2 sm:col-span-1"
            style={{ borderColor: "#F4E7EA" }}
          >
            <span style={{ color: "#F43C69" }}>
              <Icon name="shield" size={21} />
            </span>
            <div>
              <p className="text-[9px] font-900" style={{ color: "#292326" }}>
                Tus datos están seguros
              </p>
              <p
                className="text-[8px] font-600 leading-relaxed"
                style={{ color: "#82767A" }}
              >
                Tu información es confidencial y será utilizada únicamente para
                procesar tu pedido.
              </p>
            </div>
          </div>
        </section>

        <section
          className="rounded-xl border p-3 sm:p-4"
          style={{
            background: "linear-gradient(135deg,#FFF9FA,#FFF3F6)",
            borderColor: "#F6E1E6",
          }}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span style={{ color: "#F43C69" }}>
                <Icon name="bag" size={17} />
              </span>
              <h2 className="text-sm font-900" style={{ color: "#292326" }}>
                Resumen de tu pedido
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="rounded-md border px-3 py-1 text-[9px] font-700"
                style={{ borderColor: "#F6AFC0", color: "#F43C69" }}
              >
                Pedido generado
              </span>
              <strong className="text-base" style={{ color: "#F43C69" }}>
                {orderNumber}
              </strong>
            </div>
          </div>

          <div className="grid gap-x-7 gap-y-3 sm:grid-cols-2">
            <div
              className="space-y-3 sm:border-r sm:pr-5"
              style={{ borderColor: "#EEDDE1" }}
            >
              <SummaryItem icon="shirt" label="Resumen de compra">
                Vestido negro talla M + Top rosado talla S +<br />
                Pantalón cargo beige talla L
              </SummaryItem>
              <SummaryItem icon="tag" label="Valor de productos">
                <strong className="text-xs">$ 148.000</strong>
              </SummaryItem>
            </div>
            <div className="space-y-3">
              <SummaryItem icon="truck" label="Tipo de entrega">
                Envío
              </SummaryItem>
              <SummaryItem icon="wallet" label="Modalidad del envío">
                Contado (el envío ya fue pagado por adelantado)
              </SummaryItem>
              <SummaryItem icon="card" label="Valor del envío">
                <strong className="text-xs">$ 10.000</strong>
              </SummaryItem>
            </div>
          </div>

          <div
            className="mt-3 grid grid-cols-3 divide-x border-t pt-3"
            style={{ borderColor: "#EEDDE1" }}
          >
            <div className="flex items-center gap-2 px-1 sm:px-3">
              <span style={{ color: "#F43C69" }}>
                <Icon name="card" size={16} />
              </span>
              <div>
                <p className="text-[9px] font-800">Medio de pago</p>
                <p className="text-[9px] font-600">Bre-B</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-2 sm:px-5">
              <span style={{ color: "#F43C69" }}>
                <Icon name="person" size={16} />
              </span>
              <div>
                <p className="text-[9px] font-800">Vendedor</p>
                <p className="text-[9px] font-600">VEN-003</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-2 sm:px-5">
              <span style={{ color: "#F43C69" }}>
                <Icon name="clock" size={16} />
              </span>
              <div>
                <p className="text-[9px] font-800">Estado actual</p>
                <span
                  className="rounded bg-[#FFE4EA] px-2 py-0.5 text-[8px] font-700"
                  style={{ color: "#E43B61" }}
                >
                  {reported ? "Retenido por revisión" : "Pedido generado"}
                </span>
              </div>
            </div>
          </div>
        </section>

        <div
          className="my-2 flex items-center justify-between gap-2 rounded-lg border border-dashed px-3 py-2"
          style={{
            borderColor: reported ? "#E6B44D" : "#F49AB0",
            background: reported ? "#FFFBF1" : "#FFFAFB",
          }}
        >
          <div
            className="flex items-center gap-2 text-[9px] font-600"
            style={{ color: "#554A4D" }}
          >
            <span style={{ color: reported ? "#C58A10" : "#F43C69" }}>
              <Icon name="info" size={15} />
            </span>
            {reported
              ? "Tu reporte fue recibido. Un asesor revisará la información antes de continuar."
              : "Si encuentras algún error en la información anterior, por favor repórtalo antes de continuar."}
          </div>
          <button
            type="button"
            onClick={() => setReported((value) => !value)}
            className="flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[9px] font-800"
            style={{
              borderColor: reported ? "#E5B84F" : "#F48CA5",
              color: reported ? "#A8750B" : "#F43C69",
            }}
          >
            <Icon name={reported ? "check" : "alert"} size={13} />
            {reported ? "Reporte enviado" : "Reportar un error"}
          </button>
        </div>

        <section
          className="rounded-xl border p-3 sm:p-4"
          style={{ borderColor: "#F0E4E6" }}
        >
          <div className="mb-3 flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: "#FFF0F4", color: "#F43C69" }}
            >
              <Icon name="person" size={22} />
            </div>
            <div>
              <h2 className="text-sm font-900" style={{ color: "#292326" }}>
                Tus datos
              </h2>
              <p className="text-[9px] font-600" style={{ color: "#817579" }}>
                Por favor completa la siguiente información para continuar con
                tu pedido.
              </p>
            </div>
          </div>

          <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-6">
            <InputField
              label="1. Nombre completo"
              required
              className="sm:col-span-2"
            >
              <input
                className={inputClass}
                placeholder="Escribe tu nombre completo"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </InputField>
            <InputField label="2. Documento" required className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="Cédula o NIT"
                value={document}
                onChange={(event) => setDocument(event.target.value)}
              />
            </InputField>
            <InputField
              label="3. Correo electrónico"
              required
              className="sm:col-span-2"
            >
              <input
                type="email"
                className={inputClass}
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </InputField>
            <InputField label="4. Ciudad" required className="sm:col-span-2">
              <select
                className={inputClass}
                value={city}
                onChange={(event) => setCity(event.target.value)}
              >
                <option value="">Selecciona tu ciudad</option>
                {cities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </InputField>
            <InputField label="5. Dirección" required className="sm:col-span-4">
              <input
                className={inputClass}
                placeholder="Ej: Carrera 15 # 45-20"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />
            </InputField>
            <InputField label="6. Barrio" required className="sm:col-span-2">
              <input
                className={inputClass}
                placeholder="Ej: Chapinero"
                value={neighborhood}
                onChange={(event) => setNeighborhood(event.target.value)}
              />
            </InputField>
            <InputField
              label="7. Complemento o indicaciones"
              className="sm:col-span-4"
            >
              <input
                className={inputClass}
                placeholder="Apartamento, interior, referencias, color de la casa, etc."
                value={details}
                onChange={(event) => setDetails(event.target.value)}
              />
              <span
                className="text-[8px] font-600"
                style={{ color: "#95898C" }}
              >
                Opcional
              </span>
            </InputField>
          </div>

          <div
            className="mt-2 flex items-start gap-2 rounded-lg border px-3 py-2"
            style={{ background: "#FFF5F7", borderColor: "#FBE6EB" }}
          >
            <span style={{ color: "#F43C69" }}>
              <Icon name="pin" size={16} />
            </span>
            <p className="text-[9px] font-600 leading-relaxed">
              <strong>Si tu pedido es “Recoge en tienda”</strong>, no es
              necesario completar los campos de dirección.
              <br />
              Recuerda que te avisaremos cuando tu pedido esté listo para
              recoger.
            </p>
          </div>

          <div className="mt-3 space-y-2">
            <label className="flex cursor-pointer items-start gap-2 text-[9px] font-600">
              <input
                type="checkbox"
                className="mt-0.5 accent-[#F43C69]"
                checked={terms}
                onChange={(event) => setTerms(event.target.checked)}
              />
              <span>
                <strong>
                  Acepto los Términos y condiciones de compra de Outfits
                  Chimbitas <span style={{ color: "#F43C69" }}>*</span>
                </strong>
                <br />
                <span style={{ color: "#8B7E82" }}>
                  Consulta nuestros términos y condiciones{" "}
                  <u style={{ color: "#F43C69" }}>aquí</u>.
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-2 text-[9px] font-600">
              <input
                type="checkbox"
                className="mt-0.5 accent-[#F43C69]"
                checked={privacy}
                onChange={(event) => setPrivacy(event.target.checked)}
              />
              <span>
                <strong>
                  Autorizo el tratamiento de mis datos personales conforme a la
                  Ley 1581 de 2012 <span style={{ color: "#F43C69" }}>*</span>
                </strong>
                <br />
                <span style={{ color: "#8B7E82" }}>
                  Conoce nuestra Política de tratamiento de datos{" "}
                  <u style={{ color: "#F43C69" }}>aquí</u>.
                </span>
              </span>
            </label>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-[200px_1fr]">
            <div
              className="flex items-center justify-between rounded-lg border px-2 py-1.5"
              style={{ borderColor: "#F5E3E7" }}
            >
              <div className="flex items-center gap-2">
                <span style={{ color: "#F43C69" }}>
                  <Icon name="whatsapp" size={18} />
                </span>
                <div>
                  <p className="text-[8px] font-900">¿Necesitas ayuda?</p>
                  <p className="text-[7px] font-600">Escríbenos por WhatsApp</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  window.open(
                    "https://wa.me/573001234567",
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
                className="rounded-md px-3 py-2 text-[8px] font-800 text-white"
                style={{ background: "#F43C69" }}
              >
                Chatear ahora
              </button>
            </div>
            <div>
              <button
                type="button"
                disabled={!canSubmit}
                onClick={() => canSubmit && setSubmitted(true)}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg text-xs font-800 text-white shadow-[0_5px_14px_rgba(244,60,105,0.2)] disabled:cursor-not-allowed disabled:opacity-45"
                style={{ background: "linear-gradient(90deg,#F22D61,#F54E79)" }}
              >
                <Icon name="lock" size={15} />
                Enviar mis datos y continuar
              </button>
              <p
                className="mt-1 text-center text-[8px] font-600"
                style={{ color: "#A29699" }}
              >
                Al enviar tus datos, confirmas que la información es correcta.
              </p>
            </div>
          </div>
        </section>

        <section
          className="mt-2 grid grid-cols-[30px_1fr] gap-3 rounded-xl border px-3 py-2.5 sm:grid-cols-[30px_1fr_260px]"
          style={{ background: "#FFFDF8", borderColor: "#F5E8CA" }}
        >
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ background: "#FFD137", color: "#2D2528" }}
          >
            <Icon name="bell" size={17} />
          </div>
          <div>
            <p className="text-[9px] font-900">
              Si reportas un error, tu pedido será revisado por nuestro asesor.
            </p>
            <p className="mt-1 text-[8px] font-600">
              Tu formulario pasará a estado{" "}
              <strong>“Retenido por inconsistencia”</strong> y te contactaremos
              lo antes posible.
            </p>
          </div>
          <div className="col-span-2 flex items-center justify-center gap-1 sm:col-span-1">
            <span
              className="rounded-md border px-2 py-1 text-center text-[7px] font-700"
              style={{ borderColor: "#EED084" }}
            >
              Retenido por
              <br />
              inconsistencia
            </span>
            <span className="text-[#C8BDAF]">→</span>
            <span
              className="rounded-md border px-2 py-1 text-center text-[7px] font-700"
              style={{ borderColor: "#D9D2C8" }}
            >
              Corrección
              <br />y revisión
            </span>
            <span className="text-[#C8BDAF]">→</span>
            <span
              className="rounded-md border px-2 py-1 text-center text-[7px] font-700"
              style={{ background: "#F1FAF0", borderColor: "#CBE5C7" }}
            >
              Datos
              <br />
              completos
            </span>
          </div>
        </section>

        <footer
          className="pt-2 text-center text-[8px] font-600"
          style={{ color: "#8D8084" }}
        >
          ✦ &nbsp; Gracias por confiar en Outfits Chimbitas &nbsp; ♡ &nbsp; ✦
        </footer>
      </main>
    </div>
  )
}
