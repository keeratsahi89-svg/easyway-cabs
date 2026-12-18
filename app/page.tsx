"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "918091680912";

const packages = [
  {
    name: "Shimla & Kufri Escape",
    duration: "3 Days / 2 Nights",
    price: "₹6,999",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85",
    description:
      "Explore the charm of Shimla, scenic Kufri, and the beautiful Himalayan landscapes.",
  },
  {
    name: "Manali Adventure",
    duration: "5 Days / 4 Nights",
    price: "₹11,999",
    image:
      "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=900&q=85",
    description:
      "Discover snow-capped mountains, valleys, adventure spots, and unforgettable views.",
  },
  {
    name: "Dharamshala & McLeodganj",
    duration: "3 Days / 2 Nights",
    price: "₹7,999",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d6e8c9b5?auto=format&fit=crop&w=900&q=85",
    description:
      "Experience peaceful monasteries, mountain views, and the beauty of Dharamshala.",
  },
  {
    name: "Complete Himachal Tour",
    duration: "7 Days / 6 Nights",
    price: "₹18,999",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=85",
    description:
      "A memorable journey through Himachal's most beautiful destinations.",
  },
];

export default function Home() {
  const [bookingType, setBookingType] = useState<"taxi" | "package">("taxi");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [packageName, setPackageName] = useState("");

  function sendBookingToWhatsApp() {
    if (!pickup || !destination || !travelDate) {
      alert("Please fill in your pickup, destination, and travel date.");
      return;
    }

    if (bookingType === "package" && !packageName) {
      alert("Please select a holiday package.");
      return;
    }

    const message = `
Hello Easyway Cabs!

I would like to make a booking.

Booking Type: ${bookingType === "taxi" ? "Taxi Booking" : "Holiday Package"}
Pickup Location: ${pickup}
Destination: ${destination}
Travel Date: ${travelDate}
${bookingType === "package" ? `Selected Package: ${packageName}` : ""}

Please share the details and availability.
    `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  }

  function enquireAboutPackage(name: string) {
    const message = `Hello Easyway Cabs! I am interested in the ${name} holiday package. Please share more details and availability.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  function shareFeedback() {
    const message =
      "Hello Easyway Cabs! I would like to share my travel experience and feedback.";

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#10213a]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1830] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af69] text-xl font-bold text-[#d4af69]">
              E
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                EASYWAY <span className="text-[#d4af69]">CABS</span>
              </h1>
              <p className="text-[10px] tracking-[3px] text-gray-300">
                TRAVEL IN COMFORT
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#home" className="transition hover:text-[#d4af69]">
              Home
            </a>
            <a href="#services" className="transition hover:text-[#d4af69]">
              Services
            </a>
            <a href="#packages" className="transition hover:text-[#d4af69]">
              Packages
            </a>
            <a href="#reviews" className="transition hover:text-[#d4af69]">
              Feedback
            </a>
            <a
              href="#booking"
              className="rounded-full bg-[#d4af69] px-5 py-2.5 font-semibold text-[#0b1830] transition hover:bg-[#e5c88b]"
            >
              Book Your Ride
            </a>
          </nav>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#d4af69] px-4 py-2 text-sm font-semibold text-[#0b1830] md:hidden"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-[620px] items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7,17,35,0.92) 0%, rgba(7,17,35,0.70) 48%, rgba(7,17,35,0.15) 100%), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-24 md:px-10">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-[#d4af69]">
              Premium Travel Experience
            </p>

            <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Discover the
              <span className="block text-[#d4af69]">
                Beauty of Himachal
              </span>
              with Easyway Cabs
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-200">
              Your journey deserves comfort, reliability, and unforgettable
              mountain views. Travel with us for a premium experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#booking"
                className="rounded-full bg-[#d4af69] px-8 py-4 font-bold text-[#0b1830] transition hover:scale-105 hover:bg-[#e5c88b]"
              >
                Plan Your Journey
              </a>

              <a
                href="#packages"
                className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0b1830]"
              >
                Explore Packages
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-white">
              <div>
                <p className="text-2xl font-bold text-[#d4af69]">Comfort</p>
                <p className="mt-1 text-gray-300">Every Journey</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#d4af69]">Reliable</p>
                <p className="mt-1 text-gray-300">Travel Service</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#d4af69]">Scenic</p>
                <p className="mt-1 text-gray-300">Himalayan Tours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING SECTION */}
      <section id="booking" className="relative z-10 -mt-10 px-5">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#e5dfd2] bg-white p-6 shadow-2xl md:p-10">
          <div className="mb-7 text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#b38b42]">
              Start Your Journey
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0b1830]">
              Book Your Ride
            </h2>
          </div>

          <div className="mb-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setBookingType("taxi")}
              className={`rounded-full px-7 py-3 font-semibold transition ${
                bookingType === "taxi"
                  ? "bg-[#0b1830] text-white"
                  : "border border-gray-300 bg-white text-[#0b1830]"
              }`}
            >
              Taxi Booking
            </button>

            <button
              type="button"
              onClick={() => setBookingType("package")}
              className={`rounded-full px-7 py-3 font-semibold transition ${
                bookingType === "package"
                  ? "bg-[#0b1830] text-white"
                  : "border border-gray-300 bg-white text-[#0b1830]"
              }`}
            >
              Holiday Package
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Pickup Location
              </label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup location"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b38b42]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b38b42]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Travel Date
              </label>
              <input
                type="date"
                min="2026-12-18"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b38b42]"
              />
            </div>

            {bookingType === "package" && (
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Select Package
                </label>
                <select
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#b38b42]"
                >
                  <option value="">Choose a package</option>
                  {packages.map((pkg) => (
                    <option key={pkg.name} value={pkg.name}>
                      {pkg.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={sendBookingToWhatsApp}
            className="mt-7 w-full rounded-xl bg-[#0b1830] px-6 py-4 font-bold text-white transition hover:bg-[#162b4d]"
          >
            Continue on WhatsApp →
          </button>

          <p className="mt-3 text-center text-xs text-gray-500">
            Your booking enquiry will be sent directly to Easyway Cabs on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#b38b42]">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Travel Your Way
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Whether it is a short ride or a memorable holiday, we make
              travelling easier and more comfortable.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "🚘",
                title: "Local & Outstation Taxi",
                text: "Convenient taxi services for local travel, outstation journeys, and airport transfers.",
              },
              {
                icon: "🏔️",
                title: "Himachal Holiday Tours",
                text: "Explore Shimla, Manali, Dharamshala, and other beautiful mountain destinations.",
              },
              {
                icon: "🧳",
                title: "Customized Travel",
                text: "Plan a journey around your schedule, destination, and travel preferences.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-[#e8e1d5] bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="text-5xl">{service.icon}</div>
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="bg-[#0b1830] px-5 py-24 text-white md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#d4af69]">
              Curated Holidays
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Explore Our Travel Packages
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-300">
              Discover beautiful destinations with thoughtfully planned
              holiday experiences.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#142541] transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <span className="rounded-full bg-[#d4af69] px-3 py-1 text-xs font-bold text-[#0b1830]">
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold">{pkg.name}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-300">
                    {pkg.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-gray-400">Starting from</p>
                      <p className="text-xl font-bold text-[#d4af69]">
                        {pkg.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => enquireAboutPackage(pkg.name)}
                      className="rounded-full bg-[#d4af69] px-4 py-2 text-sm font-bold text-[#0b1830] transition hover:bg-[#e5c88b]"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Package prices are indicative and subject to confirmation.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful Himalayan mountain scenery"
              className="h-[450px] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#b38b42]">
              The Easyway Difference
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              Your Comfort Is
              <span className="block text-[#b38b42]">Our Priority</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              At Easyway Cabs, we believe every journey should be comfortable,
              convenient, and memorable. From city rides to Himalayan holidays,
              we aim to make your travel experience smooth.
            </p>

            <div className="mt-8 space-y-5">
              {[
                ["✦", "Comfortable Travel", "Enjoy a relaxed journey to your destination."],
                ["✦", "Personalized Enquiries", "Plan trips according to your requirements."],
                ["✦", "Easy Booking", "Send your travel details directly through WhatsApp."],
                ["✦", "Beautiful Destinations", "Explore the scenic beauty of Himachal Pradesh."],
              ].map(([icon, title, text]) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0e5cd] font-bold text-[#a47b31]">
                    {icon}
                  </div>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}
      <section id="reviews" className="bg-[#eee9df] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[3px] text-[#b38b42]">
            Your Experience Matters
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            We Would Love to Hear From You
          </h2>

          <div className="mx-auto mt-8 flex max-w-2xl justify-center gap-2 text-3xl text-[#b38b42]">
            ★ ★ ★ ★ ★
          </div>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            Have you travelled with Easyway Cabs? Your feedback helps us
            improve our service and create better travel experiences for
            everyone.
          </p>

          <button
            type="button"
            onClick={shareFeedback}
            className="mt-8 rounded-full bg-[#0b1830] px-8 py-4 font-bold text-white transition hover:bg-[#162b4d]"
          >
            Share Your Experience on WhatsApp
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#071225] px-5 py-14 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">
              EASYWAY <span className="text-[#d4af69]">CABS</span>
            </h2>
            <p className="mt-4 max-w-sm leading-7 text-gray-400">
              Your trusted travel companion for comfortable rides and
              memorable Himachal journeys.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#d4af69]">Quick Links</h3>
            <div className="mt-4 space-y-3 text-gray-300">
              <p><a href="#home" className="hover:text-[#d4af69]">Home</a></p>
              <p><a href="#services" className="hover:text-[#d4af69]">Services</a></p>
              <p><a href="#packages" className="hover:text-[#d4af69]">Packages</a></p>
              <p><a href="#booking" className="hover:text-[#d4af69]">Book a Ride</a></p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#d4af69]">Contact Us</h3>
            <p className="mt-4 text-gray-300">WhatsApp: +91 80916 80912</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-[#d4af69] px-6 py-3 font-bold text-[#0b1830] transition hover:bg-[#e5c88b]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © 2026 Easyway Cabs. All rights reserved.
        </div>
      </footer>
    </main>
  );
}