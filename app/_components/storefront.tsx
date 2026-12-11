"use client";

import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import {
  BRAND,
  CATEGORIES,
  CITY,
  DAYS,
  EMPTY_CART,
  FIRST_DELIVERY,
  FREE_CHAAT_MIN_BOWLS,
  MENU,
  SLOTS,
  STARTING_PRICE,
  SUBSCRIPTION,
  whatsappUrl,
  type Diet,
  type ItemId,
} from "@/lib/site";

type Day = (typeof DAYS)[number];
type Slot = (typeof SLOTS)[number];
type Quantities = Record<ItemId, number>;
type FormField = "name" | "phone" | "address";

const MAX_QTY = 20;

const FLOATING = [
  { e: "🍎", top: "14%", left: "5%", d: 0 },
  { e: "🍌", top: "72%", left: "7%", d: 1 },
  { e: "🍇", top: "18%", left: "88%", d: 0.5 },
  { e: "🥝", top: "76%", left: "86%", d: 1.5 },
  { e: "🍊", top: "46%", left: "93%", d: 2 },
  { e: "🍓", top: "88%", left: "48%", d: 0.8 },
  { e: "🍍", top: "40%", left: "2%", d: 1.2 },
];

const FEATURES = [
  { icon: "🌅", title: "Cut fresh at sunrise", text: "Fruits bought from the mandi at 5 AM and cut just before delivery." },
  { icon: "🧤", title: "100% hygienic", text: "Gloves, caps, washed fruits and sealed bowls. Always." },
  { icon: "🛵", title: "Doorstep delivery", text: `Quick delivery across ${CITY} in your chosen time slot.` },
  { icon: "💪", title: "Built for fitness", text: "Fruit bowls with no added sugar, and high-protein meals cooked in pure ghee." },
];

/** Standard Indian veg / non-veg (egg) label: a coloured square with a dot. */
function DietMark({ diet }: { diet: Diet }) {
  const veg = diet === "veg";
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Contains egg"}
      title={veg ? "Vegetarian" : "Contains egg"}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-2 ${
        veg ? "border-green-600" : "border-amber-800"
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${veg ? "bg-green-600" : "bg-amber-800"}`} />
    </span>
  );
}

const STEPS = [
  { n: "1", title: "Pick your bowls", text: "Choose from our weekend menu." },
  { n: "2", title: "Select day and time", text: "Saturday or Sunday, morning or evening." },
  { n: "3", title: "Order on WhatsApp", text: "We confirm and deliver it fresh." },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
} as const;

/** Normalises pasted/typed Indian numbers ("+91 98765-43210", "098765…") to 10 digits. */
function normalisePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

function openWhatsApp(url: string) {
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.assign(url); // popup blocked: navigate in this tab
}

export function Storefront() {
  const [qty, setQty] = useState<Quantities>(EMPTY_CART);
  const [day, setDay] = useState<Day>(DAYS[0]);
  const [slot, setSlot] = useState<Slot>(SLOTS[0]);
  const [form, setForm] = useState<Record<FormField, string>>({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");

  const orderRef = useRef<HTMLElement>(null);
  const orderVisible = useInView(orderRef, { amount: 0.15 });

  const total = MENU.reduce((sum, item) => sum + qty[item.id] * item.price, 0);
  const count = MENU.reduce((sum, item) => sum + qty[item.id], 0);
  const freeChaat = qty.regular + qty.premium >= FREE_CHAAT_MIN_BOWLS;

  const change = (id: ItemId, delta: number) => {
    setQty((q) => ({ ...q, [id]: Math.min(MAX_QTY, Math.max(0, q[id] + delta)) }));
    setError("");
  };

  const updateField =
    (field: FormField) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = field === "phone" ? normalisePhone(e.target.value) : e.target.value;
      setForm((f) => ({ ...f, [field]: value }));
      setError("");
    };

  const placeOrder = () => {
    const name = form.name.trim();
    const phone = form.phone.trim();
    const address = form.address.trim();

    if (count === 0) return setError("Add at least one bowl to your order.");
    if (!name) return setError("Enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("Enter a valid 10-digit mobile number.");
    if (address.length < 10) return setError("Enter your full delivery address with a landmark.");

    const lines = MENU.filter((i) => qty[i.id] > 0).map(
      (i) => `• ${qty[i.id]} × ${i.name} = ₹${qty[i.id] * i.price}`
    );
    if (freeChaat) lines.push("• 1 × Fruit Chaat (FREE launch offer)");

    const message =
      `Hi ${BRAND}! I'd like to order:\n\n${lines.join("\n")}\n\n` +
      `Total: ₹${total}\nDay: ${day}\nTime: ${slot}\n\n` +
      `Name: ${name}\nPhone: ${phone}\nAddress: ${address}`;

    openWhatsApp(whatsappUrl(message));
  };

  return (
    <MotionConfig reducedMotion="user">
      <main id="top" className="overflow-x-clip">
        {/* NAVBAR */}
        <motion.header
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed top-0 z-50 w-full border-b border-orange-100 bg-white/70 backdrop-blur-md"
        >
          <nav
            aria-label="Main"
            className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
          >
            <a href="#top" className="flex items-center gap-1.5 whitespace-nowrap text-lg font-extrabold sm:gap-2 sm:text-xl">
              <span aria-hidden="true" className="text-xl sm:text-2xl">🥗</span>
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {BRAND}
              </span>
            </a>
            <div className="hidden gap-8 text-sm font-medium text-gray-600 md:flex">
              <a href="#menu" className="hover:text-orange-500">Fruit bowls</a>
              <a href="#gym-meals" className="hover:text-orange-500">Gym meals</a>
              <a href="#why" className="hover:text-orange-500">Why us</a>
              <a href="#how" className="hover:text-orange-500">How it works</a>
            </div>
            <a
              href="#order"
              className="whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:scale-105 sm:px-5"
            >
              Order now
            </a>
          </nav>
        </motion.header>

        {/* HERO */}
        <section className="relative flex min-h-screen items-center pt-20">
          <div aria-hidden="true" className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-orange-200/50 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-pink-200/50 blur-3xl" />

          {FLOATING.map((f) => (
            <motion.span
              key={f.e}
              aria-hidden="true"
              className="pointer-events-none absolute hidden text-4xl sm:block md:text-5xl"
              style={{ top: f.top, left: f.left }}
              animate={{ y: [0, -25, 0], rotate: [0, 15, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: f.d, ease: "easeInOut" }}
            >
              {f.e}
            </motion.span>
          ))}

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.p
                variants={fadeUp}
                className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-sm font-semibold text-orange-700"
              >
                <span aria-hidden="true">🎉 </span>Launch offer: buy {FREE_CHAAT_MIN_BOWLS} fruit bowls, get a fruit chaat free
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl"
              >
                Fresh fruit bowls,{" "}
                <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  every weekend
                </span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-5 max-w-md text-lg text-gray-600">
                Fresh fruit bowls and high-protein gym meals, made every Saturday
                and Sunday and delivered to your door in {CITY}. Healthy, hygienic
                and delicious.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#order"
                  className="rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-8 py-4 font-semibold text-white shadow-xl shadow-orange-200 transition hover:scale-105"
                >
                  Order on WhatsApp
                </a>
                <a
                  href="#menu"
                  className="rounded-full border-2 border-gray-200 bg-white px-8 py-4 font-semibold transition hover:border-orange-300"
                >
                  View menu
                </a>
              </motion.div>
              <motion.dl variants={fadeUp} className="mt-10 flex flex-wrap gap-8">
                {[
                  [`₹${STARTING_PRICE}`, "Starting price"],
                  [FIRST_DELIVERY, "First delivery"],
                  ["Sat–Sun", "Every weekend"],
                ].map(([big, small]) => (
                  <div key={small} className="flex flex-col-reverse">
                    <dt className="text-sm text-gray-500">{small}</dt>
                    <dd className="text-2xl font-bold">{big}</dd>
                  </div>
                ))}
              </motion.dl>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 md:h-[420px] md:w-[420px]"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="blob absolute inset-0 bg-gradient-to-br from-orange-300 via-pink-300 to-purple-300"
              />
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative text-[130px] sm:text-[150px] md:text-[200px]"
              >
                🥗
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-2 left-0 rounded-2xl bg-white px-4 py-3 shadow-xl"
              >
                <p className="text-xs text-gray-500">Freshly cut</p>
                <p className="font-bold">Every morning 🌅</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute right-0 top-6 rounded-2xl bg-white px-4 py-3 shadow-xl"
              >
                <p className="text-xs text-gray-500">New on the menu</p>
                <p className="font-bold">Gym meals 💪</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* MENU */}
        <section id="menu" aria-labelledby="menu-heading" className="py-24">
          <div className="mx-auto max-w-6xl px-5">
            <motion.div variants={fadeUp} {...inView} className="text-center">
              <p className="font-semibold text-orange-600">Weekend menu</p>
              <h2 id="menu-heading" className="mt-2 text-4xl font-extrabold">Pick your bowl</h2>
            </motion.div>

            {CATEGORIES.map((cat) => (
            <div key={cat.id} id={cat.anchor} className="mt-16">
            <motion.div variants={fadeUp} {...inView} className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">{cat.eyebrow}</p>
              <h3 className="mt-1 text-3xl font-extrabold">{cat.title}</h3>
              <p className="mt-1 text-gray-600">{cat.blurb}</p>
            </motion.div>
            <motion.ul variants={stagger} {...inView} className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {MENU.filter((item) => item.category === cat.id).map((item) => (
                <motion.li
                  key={item.id}
                  variants={fadeUp}
                  whileHover={{ y: -10 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-lg shadow-orange-100/50"
                >
                  <span
                    className={`absolute right-5 top-5 rounded-full ${item.tagColor} px-3 py-1 text-xs font-semibold text-white`}
                  >
                    {item.tag}
                  </span>
                  {item.image ? (
                    <div className="relative h-52 overflow-hidden rounded-2xl">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`flex h-52 items-center justify-center rounded-2xl bg-gradient-to-br ${item.bg}`}
                    >
                      <span className="text-8xl transition duration-500 group-hover:rotate-12 group-hover:scale-125">
                        {item.emoji}
                      </span>
                    </div>
                  )}
                  <div className="mt-5 flex items-start justify-between gap-3">
                    <div>
                      <h4 className="flex items-start gap-2 text-xl font-bold">
                        <span className="mt-1.5"><DietMark diet={item.diet} /></span>
                        {item.name}
                      </h4>
                      {item.weight && <p className="ml-6 text-sm text-gray-500">{item.weight}</p>}
                    </div>
                    <p className="text-2xl font-extrabold text-orange-600">₹{item.price}</p>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-gray-600">{item.desc}</p>

                  <dl
                    aria-label={`Nutrition per serving for ${item.name}`}
                    className="mt-4 grid grid-cols-5 divide-x divide-orange-100 rounded-2xl bg-orange-50/60 py-2 text-center"
                  >
                    {[
                      ["Calories", `${item.nutrition.kcal}`, "kcal"],
                      ["Protein", `${item.nutrition.protein}`, "g"],
                      ["Carbs", `${item.nutrition.carbs}`, "g"],
                      ["Fat", `${item.nutrition.fat}`, "g"],
                      ["Fibre", `${item.nutrition.fiber}`, "g"],
                    ].map(([label, value, unit]) => (
                      <div key={label} className="flex flex-col-reverse px-0.5">
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-gray-500 sm:text-[11px]">
                          {label}
                        </dt>
                        <dd className={`text-sm font-bold ${label === "Protein" ? "text-orange-600" : "text-gray-900"}`}>
                          {value}
                          <span className="text-[10px] font-medium text-gray-500">{unit === "g" ? "g" : ""}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-xs text-gray-600">
                    <span className="font-semibold text-gray-700">Rich in:</span> {item.highlights.join(" · ")}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    {qty[item.id] === 0 ? (
                      <button
                        type="button"
                        onClick={() => change(item.id, 1)}
                        className="w-full rounded-full bg-gray-900 py-3 font-semibold text-white transition hover:bg-orange-600"
                      >
                        Add to order
                      </button>
                    ) : (
                      <div className="flex w-full items-center justify-between rounded-full bg-orange-50 p-1">
                        <button
                          type="button"
                          aria-label={`Remove one ${item.name}`}
                          onClick={() => change(item.id, -1)}
                          className="h-10 w-10 rounded-full bg-white text-xl font-bold shadow"
                        >
                          −
                        </button>
                        <motion.span
                          key={qty[item.id]}
                          initial={{ scale: 1.6 }}
                          animate={{ scale: 1 }}
                          aria-live="polite"
                          className="text-lg font-bold"
                        >
                          {qty[item.id]}
                        </motion.span>
                        <button
                          type="button"
                          aria-label={`Add one ${item.name}`}
                          disabled={qty[item.id] >= MAX_QTY}
                          onClick={() => change(item.id, 1)}
                          className="h-10 w-10 rounded-full bg-orange-500 text-xl font-bold text-white shadow disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </motion.li>
              ))}
            </motion.ul>
            </div>
            ))}

            <p className="mt-10 text-center text-xs text-gray-500">
              Nutrition values are approximate, per serving, calculated from standard food
              composition data (USDA, IFCT). Actual values vary with fruit size, season and
              preparation.
            </p>

            <motion.div
              variants={fadeUp}
              {...inView}
              className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-center text-white md:flex-row md:text-left"
            >
              <div>
                <p className="text-sm text-orange-300">Weekend subscription</p>
                <h3 className="text-2xl font-bold">
                  {SUBSCRIPTION.bowls} regular bowls a month for ₹{SUBSCRIPTION.price}
                </h3>
                <p className="text-gray-300">
                  Delivered every Saturday or Sunday. Save ₹{SUBSCRIPTION.savings}.
                </p>
              </div>
              <a
                href={whatsappUrl(
                  `Hi ${BRAND}! I want the weekend subscription (${SUBSCRIPTION.bowls} bowls for ₹${SUBSCRIPTION.price}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-6 py-3 font-semibold text-gray-900 transition hover:scale-105"
              >
                Subscribe
              </a>
            </motion.div>
          </div>
        </section>

        {/* WHY US */}
        <section id="why" aria-labelledby="why-heading" className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-5">
            <motion.h2
              id="why-heading"
              variants={fadeUp}
              {...inView}
              className="text-center text-4xl font-extrabold"
            >
              Why people love {BRAND}
            </motion.h2>
            <motion.ul
              variants={stagger}
              {...inView}
              className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {FEATURES.map((f) => (
                <motion.li
                  key={f.title}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-3xl border border-orange-100 bg-orange-50/40 p-6"
                >
                  <div aria-hidden="true" className="text-4xl">{f.icon}</div>
                  <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{f.text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" aria-labelledby="how-heading" className="py-24">
          <div className="mx-auto max-w-5xl px-5">
            <motion.h2
              id="how-heading"
              variants={fadeUp}
              {...inView}
              className="text-center text-4xl font-extrabold"
            >
              How it works
            </motion.h2>
            <motion.ol variants={stagger} {...inView} className="mt-14 grid gap-8 md:grid-cols-3">
              {STEPS.map((s) => (
                <motion.li key={s.n} variants={fadeUp} className="text-center">
                  <div
                    aria-hidden="true"
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-2xl font-extrabold text-white shadow-lg shadow-orange-200"
                  >
                    {s.n}
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-gray-600">{s.text}</p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        {/* ORDER */}
        <section
          id="order"
          ref={orderRef}
          aria-labelledby="order-heading"
          className="bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-24"
        >
          <div className="mx-auto max-w-3xl px-5">
            <motion.form
              variants={fadeUp}
              {...inView}
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                placeOrder();
              }}
              className="rounded-3xl bg-white p-6 shadow-2xl shadow-orange-100 md:p-10"
            >
              <h2 id="order-heading" className="text-3xl font-extrabold">Place your order</h2>
              <p className="mt-1 text-gray-500">We&apos;ll confirm on WhatsApp within minutes.</p>

              {CATEGORIES.map((cat) => (
              <div key={cat.id} className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">{cat.title}</h3>
              <ul className="mt-3 space-y-3">
                {MENU.filter((item) => item.category === cat.id).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span aria-hidden="true" className="hidden text-3xl sm:inline">{item.emoji}</span>
                      <div>
                        <p className="flex items-center gap-2 font-semibold">
                          <DietMark diet={item.diet} />
                          {item.name}
                        </p>
                        <p className="text-sm text-gray-500">₹{item.price}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        aria-label={`Remove one ${item.name}`}
                        disabled={qty[item.id] === 0}
                        onClick={() => change(item.id, -1)}
                        className="h-9 w-9 rounded-full bg-gray-100 text-lg font-bold hover:bg-gray-200 disabled:opacity-40"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-bold" aria-label={`${qty[item.id]} ${item.name}`}>
                        {qty[item.id]}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add one ${item.name}`}
                        disabled={qty[item.id] >= MAX_QTY}
                        onClick={() => change(item.id, 1)}
                        className="h-9 w-9 rounded-full bg-orange-500 text-lg font-bold text-white hover:bg-orange-600 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              </div>
              ))}

              <AnimatePresence>
                {freeChaat && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    role="status"
                    className="mt-3 rounded-xl bg-green-50 px-4 py-2 text-sm font-medium text-green-700"
                  >
                    <span aria-hidden="true">🎉 </span>You get a free fruit chaat with this order
                  </motion.p>
                )}
              </AnimatePresence>

              <fieldset className="mt-8">
                <legend className="font-semibold">Choose day</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={day === d}
                      onClick={() => setDay(d)}
                      className={`rounded-2xl border-2 py-3 font-semibold transition ${
                        day === d
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "border-gray-100 hover:border-orange-200"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-semibold">Choose time</legend>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={slot === s}
                      onClick={() => setSlot(s)}
                      className={`rounded-2xl border-2 py-3 text-sm font-semibold transition ${
                        slot === s
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "border-gray-100 hover:border-orange-200"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">Your name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField("name")}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={60}
                    required
                    className="w-full rounded-2xl border-2 border-gray-100 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Mobile number</span>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateField("phone")}
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    className="w-full rounded-2xl border-2 border-gray-100 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="sr-only">Delivery address</span>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={updateField("address")}
                    placeholder="Delivery address with landmark"
                    autoComplete="street-address"
                    maxLength={300}
                    rows={2}
                    required
                    className="w-full rounded-2xl border-2 border-gray-100 px-4 py-3 outline-none focus:border-orange-400"
                  />
                </label>
              </div>

              <div aria-live="assertive">
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="mt-4 text-sm font-medium text-red-600"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <motion.p
                    key={total}
                    initial={{ scale: 1.3, color: "#f97316" }}
                    animate={{ scale: 1, color: "#111827" }}
                    className="text-3xl font-extrabold"
                  >
                    ₹{total}
                  </motion.p>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-200 hover:bg-green-700"
                >
                  Order on WhatsApp
                </motion.button>
              </div>
            </motion.form>
          </div>
        </section>

        {/* FLOATING CART — hidden while the order form is on screen so it never covers the submit button */}
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-5">
          <AnimatePresence>
            {count > 0 && !orderVisible && (
              <motion.a
                href="#order"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="pointer-events-auto flex items-center gap-4 rounded-full bg-gray-900 px-6 py-3 text-white shadow-2xl"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold">
                  {count}
                </span>
                <span className="font-semibold">View order · ₹{total}</span>
              </motion.a>
            )}
          </AnimatePresence>
        </div>
      </main>
    </MotionConfig>
  );
}
