import Head from "next/head";
import Header from "../components/Header";
import EmailSignup from "../components/EmailSignup";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
// import { EffectCoverflow, Pagination } from "swiper";
const destinations = [
  {
    imageSrc:
      "https://images.unsplash.com/photo-1755127761414-c4f552bb3549?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    title: "Paris",
    caption: "Stroll by the Seine and be dazzled by the Eiffel Tower's glow.",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1755306064502-6df8d7ee33f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8",
    title: "Bali",
    caption: "Relax on pristine beaches and soak in the island's lush beauty.",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1755299159442-26c68c07e042?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNXx8fGVufDB8fHx8fA%3D%3D",
    title: "New York",
    caption:
      "Marvel at the city skyline and feel the heartbeat of the Big Apple.",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1755434218022-3cc6bfc45c76?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Tokyo",
    caption:
      "Discover neon-lit nights, rich traditions, and timeless food culture.",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1755127761414-c4f552bb3549?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    title: "Paris",
    caption: "Stroll by the Seine and be dazzled by the Eiffel Tower's glow.",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Right2Spot - Coming Soon</title>
        <meta
          name="description"
          content="Discover amazing travel destinations with Right2Spot. Coming Soon."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kalam:wght@700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Header />

      <main
        className="min-h-screen flex flex-col bg-gradient-to-b from-white via-blue-50 to-white pt-24 px-4 text-center"
        style={{ width: "100%" , justifyContent: "center", alignItems: "center" }}
      >
        {/* Cooming soon section */}
        <div
          className="flex flex-col items-center w-full max-w-3xl mb-32 pb-12 px-4"
          style={{
            paddingTop: "88px", // adjust this value to match your header height
            fontFamily: "'Montserrat', 'Inter', sans-serif",
          }}
        >
          <h1
            className="mb-6 font-extrabold text-center animated-gradient"
            style={{
              fontSize: "5rem",
              lineHeight: 1.05,
              letterSpacing: "-0.045em",
            }}
          >
            Coming Soon
          </h1>
          <p
            className="mb-2 max-w-2xl text-gray-700 text-2xl md:text-3xl text-center font-medium"
            style={{ fontFamily: "'Inter', 'sans-serif'" }}
          >
            Discover amazing travel destinations with{" "}
            <span className="text-blue-700 font-bold">Right2Spot</span>.<br />
            We’re building something incredible to help you find your next
            adventure.
          </p>
        </div>

        {/* Destination Cards Section */}
        {/* Connect, Explore, Discover Section */}
        <section
          className="w-full flex flex-col items-center mb-4 pt-20"
          style={{ paddingTop: "40px" }}
        >
          <h2
            className="text-4xl md:text-5xl font-bold text-blue-800 mb-2"
            style={{ fontFamily: "Kalam, cursive", fontSize: "3rem" }}
          >
            Connect, Explore ,Discover
          </h2>
          <p className="text-xl text-blue-600 mb-8 text-center">
            Your next adventure is just a click away.
          </p>

          {/* Swiper Carousel */}
          <div className="flex justify-center w-full max-w-screen-2xl px-2">
            <Swiper
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={"auto"}
              initialSlide={1}
              slideToClickedSlide={true}
              coverflowEffect={{
                rotate: 0,
                stretch: 10, // Boost for a much wider spread!
                depth: 30, // More 3D separation
                modifier: 2.7,
                slideShadows: false,
              }}
              pagination={{ clickable: true }}
              modules={[EffectCoverflow, Pagination]}
              className="mySwiper"
              style={{ paddingBottom: "40px", width: "100%" }}
            >
              {destinations.map((dest, idx) => (
                <SwiperSlide
                  key={idx}
                  style={{
                    width: "400px", // Increased card width!
                    height: "260px", // Increased card height!
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  className="rounded-2xl shadow-xl bg-white flex items-center justify-center mx-4 group cursor-pointer relative overflow-hidden"
                >
                  <img
                    src={dest.imageSrc}
                    alt={dest.alt || dest.title}
                    className="w-full h-full object-cover rounded-2xl"
                    style={{ width: "400px", height: "260px" }}
                  />
                  <div className="absolute left-4 bottom-4 z-10 text-white text-2xl font-bold drop-shadow-lg">
                    {dest.title}
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-8">
                    <span className="text-white text-lg font-medium">
                      {dest.caption}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        <EmailSignup />
      </main>
    </>
  );
}
