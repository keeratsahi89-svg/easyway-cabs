
"use client";

import { useState } from "react";

export default function Home() {
  const [bookingType, setBookingType] = useState<"taxi" | "packages">("taxi");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [packageName, setPackageName] = useState("");

  const whatsappNumber = "918091680912";

  const openWhatsApp = (message: string) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const handleTaxiBooking = () => {
    if (!pickup || !drop || !travelDate) {
      alert("Please fill in your pickup, destination, and travel date.");
      return;
    }

    const message = `Hello Easyway Cabs! I want to book an outstation taxi.

Pickup: ${pickup}
Destination: ${drop}
Travel Date: ${travelDate}

Please share the fare and vehicle availability.`;

    openWhatsApp(message);
  };

  const handlePackageBooking = () => {
    if (!packageName || !travelDate) {
      alert("Please select a holiday package and travel date.");
      return;
    }

    const message = `Hello Easyway Cabs! I am interested in a holiday package.

Package: ${packageName}
Travel Date: ${travelDate}

Please share the itinerary and pricing.`;

    openWhatsApp(message);
  };

  const packages = [
    {
      name: "Shimla & Kufri",
      duration: "3 Days / 2 Nights",
      price: "Starting from ₹6,999",
      emoji: "🏔️",
      description: "Explore the Queen of Hills, scenic valleys, and Kufri.",
    },
    {
      name: "Manali Adventure",
      duration: "5 Days / 4 Nights",
      price: "Starting from ₹11,999",
      emoji: "❄️",
      description: "Experience snow-capped mountains and beautiful landscapes.",
    },
    {
      name: "Dharamshala & McLeodganj",
      duration: "3 Days / 2 Nights",
      price: "Starting from ₹7,999",
      emoji: "🌲",
      description: "Discover peaceful monasteries and mountain views.",
    },
    {
      name: "Complete Himachal",
      duration: "7 Days / 6 Nights",
      price: "Starting from ₹18,999",
      emoji: "🚙",
      description: "A memorable journey through Himachal's popular destinations.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl">
              🚕
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-blue-950">
                Easyway <span className="text-orange-500">Cabs</span>
              </h1>
              <p className="text-xs font-medium text-slate-500">
                Your Journey, Our Responsibility
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-orange-500">Home</a>
            <a href="#services" className="hover:text-orange-500">Services</a>
            <a href="#packages" className="hover:text-orange-500">Packages</a>
            <a href="#contact" className="hover:text-orange-500">Contact</a>
          </div>

          <button
            onClick={() =>
              openWhatsApp("Hello Easyway Cabs! I would like to enquire about a taxi booking.")
            }
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600"
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-blue-950">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-900" />
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-300">
              ✦ Reliable Travel Partner
            </div>

            <h2 className="text-4xl font-black leading-tight text-white md:text-6xl">
              Travel More.
              <br />
              <span className="text-orange-400">Worry Less.</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100/80">
              Comfortable outstation taxi rides and unforgettable Himachal
              holidays. Your journey begins with Easyway Cabs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#booking"
                className="rounded-full bg-orange-500 px-7 py-4 font-bold text-white shadow-xl shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Plan Your Journey →
              </a>
              <a
                href="#packages"
                className="rounded-full border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Explore Packages
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 text-sm text-blue-100">
              <div>
                <p className="text-2xl font-black text-white">24/7</p>
                <p>Travel Assistance</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">Safe</p>
                <p>Comfortable Rides</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">Easy</p>
                <p>WhatsApp Booking</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-slate-900 p-8 text-center">
                <div className="text-8xl md:text-9xl">🚙</div>
                <h3 className="mt-6 text-3xl font-extrabold text-white">
                  Discover the Mountains
                </h3>
                <p className="mt-3 max-w-sm text-blue-100/70">
                  Beautiful destinations. Memorable journeys. Trusted travel.
                </p>
                <div className="mt-6 rounded-full bg-orange-500/15 px-5 py-3 text-sm font-semibold text-orange-300">
                  Himachal • Punjab • North India
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="booking" className="relative z-10 mx-auto -mt-8 max-w-6xl px-5">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-slate-200/70 md:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
                Start Here
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-blue-950">
                Book Your Journey
              </h3>
            </div>

            <div className="flex rounded-full bg-slate-100 p-1">
              <button
                onClick={() => setBookingType("taxi")}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  bookingType === "taxi"
                    ? "bg-blue-950 text-white shadow"
                    : "text-slate-600 hover:text-blue-950"
                }`}
              >
                🚕 Outstation Taxi
              </button>
              <button
                onClick={() => setBookingType("packages")}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  bookingType === "packages"
                    ? "bg-blue-950 text-white shadow"
                    : "text-slate-600 hover:text-blue-950"
                }`}
              >
                🏔️ Holiday Packages
              </button>
            </div>
          </div>

          {bookingType === "taxi" ? (
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Pickup Location
                </label>
                <input
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup city"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Destination
                </label>
                <input
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  placeholder="Where are you going?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Travel Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  min="2026-12-18"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleTaxiBooking}
                  className="w-full rounded-xl bg-orange-500 px-5 py-4 font-bold text-white transition hover:bg-orange-600"
                >
                  Enquire on WhatsApp →
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Select Holiday Package
                </label>
                <select
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                >
                  <option value="">Choose a destination</option>
                  {packages.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-600">
                  Travel Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  min="2026-12-18"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none transition focus:border-orange-500 focus:bg-white"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={handlePackageBooking}
                  className="w-full rounded-xl bg-orange-500 px-5 py-4 font-bold text-white transition hover:bg-orange-600"
                >
                  Enquire on WhatsApp →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-orange-500">
            What We Offer
          </p>
          <h2 className="mt-3 text-3xl font-black text-blue-950 md:text-4xl">
            Travel Services Made Easy
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Whether you need a comfortable taxi or a complete holiday plan,
            Easyway Cabs is ready to help.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              emoji: "🚕",
              title: "One-Way Outstation Taxi",
              text: "Book a comfortable one-way taxi for your intercity travel.",
            },
            {
              emoji: "🔁",
              title: "Round-Trip Taxi",
              text: "Enjoy convenient round-trip travel with flexible planning.",
            },
            {
              emoji: "🏔️",
              title: "Himachal Holiday Tours",
              text: "Explore Himachal with thoughtfully planned holiday packages.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">
                {service.emoji}
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-blue-950">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-500">{service.text}</p>
              <a
                href="#booking"
                className="mt-6 inline-block font-bold text-orange-500 hover:text-orange-600"
              >
                Book a Ride →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-widest text-orange-500">
                Explore Himachal
              </p>
              <h2 className="mt-3 text-3xl font-black text-blue-950 md:text-4xl">
                Popular Holiday Packages
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                Discover mountain escapes and beautiful destinations with
                Easyway Cabs.
              </p>
            </div>
            <a
              href="#booking"
              className="font-bold text-orange-500 hover:text-orange-600"
            >
              Plan a Custom Trip →
            </a>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-blue-950 to-blue-800 text-7xl">
                  {item.emoji}
                </div>
                <div className="p-6">
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                    {item.duration}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-blue-950">
                    {item.name}
                  </h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-4 font-extrabold text-orange-500">
                    {item.price}
                  </p>
                  <button
                    onClick={() => {
                      setPackageName(item.name);
                      setBookingType("packages");
                      document
                        .getElementById("booking")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-5 w-full rounded-xl bg-blue-950 px-4 py-3 font-bold text-white transition hover:bg-orange-500"
                  >
                    Enquire Now →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Package prices are illustrative starting prices and should be
            confirmed based on dates, hotels, vehicle, and number of travelers.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-500">
              Why Easyway Cabs?
            </p>
            <h2 className="mt-3 text-3xl font-black text-blue-950 md:text-4xl">
              Your Comfort Is Our Priority
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              We aim to make every journey simple, comfortable, and memorable.
              From booking your taxi to planning your holiday, our team is here
              to assist you.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Easy booking through WhatsApp",
                "Flexible travel planning",
                "Comfortable outstation journeys",
                "Personalized holiday enquiries",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-600">
                    ✓
                  </span>
                  <p className="font-semibold text-slate-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-blue-950 p-8 text-white md:p-12">
            <div className="text-6xl">🧳</div>
            <h3 className="mt-6 text-3xl font-extrabold">
              Ready for Your Next Adventure?
            </h3>
            <p className="mt-4 leading-7 text-blue-100/70">
              Tell us where you want to go. We'll help you plan your journey.
            </p>
            <button
              onClick={() =>
                openWhatsApp("Hello Easyway Cabs! I would like to plan my next trip.")
              }
              className="mt-8 rounded-full bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Start Planning →
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="bg-blue-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-black">
              Easyway <span className="text-orange-400">Cabs</span>
            </h2>
            <p className="mt-4 max-w-sm leading-7 text-blue-100/60">
              Your journey, our responsibility. Outstation taxi services and
              Himachal holiday packages.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 space-y-3 text-blue-100/60">
              <p><a href="#home" className="hover:text-orange-400">Home</a></p>
              <p><a href="#services" className="hover:text-orange-400">Services</a></p>
              <p><a href="#packages" className="hover:text-orange-400">Packages</a></p>
              <p><a href="#booking" className="hover:text-orange-400">Book a Taxi</a></p>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact Us</h3>
            <p className="mt-4 text-blue-100/60">
              WhatsApp Booking
            </p>
            <button
              onClick={() =>
                openWhatsApp("Hello Easyway Cabs! I would like to contact you.")
              }
              className="mt-3 rounded-full bg-green-600 px-5 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Chat on WhatsApp
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-center text-sm text-blue-100/40">
          © 2026 Easyway Cabs. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
