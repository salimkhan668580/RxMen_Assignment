import { Header, StepScene } from "@/components/home";
import { steps } from "@/data/steps";
import { useStepTransition } from "@/hooks/useStepTransition";
import burger from "@/assets/icons/burger.png";
import eyeIcon from "@/assets/icons/eye.png";
import icon from "@/assets/icons/icon1.png";
import map from "@/assets/icons/map.png";
import title from "@/assets/icons/title.png";
import dukan from "@/assets/dukan.png";
import shoping from "@/assets/icons/shoping.png";
import car from "@/assets/icons/car.png";
import netflix from "@/assets/icons/netflix.png";


// Peach gradient sampled directly from the source animation video — it stays
// consistent across every hero step (top #FFE3DC → mid #FEECE6 → bottom #FDF6ED).
// Step 7 is the full-bleed dark "visionaries" scene, so it keeps a black backdrop.
const HERO_PEACH = 'linear-gradient(180deg, #FFE3DC 0%, #FEECE6 50%, #FDF6ED 100%)';

const BACKGROUND_GRADIENTS = {
  1: HERO_PEACH,
  2: HERO_PEACH,
  3: HERO_PEACH,
  4: HERO_PEACH,
  5: HERO_PEACH,
  6: HERO_PEACH,
  7: 'linear-gradient(180deg, #000000 0%, #000000 100%)',
};

export function HomePage() {
  const { currentStep, previousStep, isAnimating, isLastStep, goToNextStep } =
    useStepTransition(steps.length);

  const current = steps[currentStep];
  const previous = previousStep !== null ? steps[previousStep] : null;
  const isDarkTheme = current.theme === "dark";

  // On the final hero step ("START THE JOURNEY"), clicking the scene scrolls
  // the user down into the main content instead of advancing the showcase.
  const handleStartJourney = () => {
    document
      .getElementById("content-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Top Hero Showcase area with isolated step-by-step background gradients */}
      <div className="relative bg-black min-h-[100svh] w-full overflow-hidden pt-[72px]">
        {Object.entries(BACKGROUND_GRADIENTS).map(([idStr, gradient]) => {
          const idNum = Number(idStr);
          const isActive = current.id === idNum;
          return (
            <div
              key={idStr}
              style={{ backgroundImage: gradient }}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isActive ? "opacity-100 z-0" : "opacity-0 pointer-events-none"}`}
            />
          );
        })}
        <Header variant={isDarkTheme ? "glass" : "light"} />

        <div className="relative z-10">
          <main className={`relative flex items-center justify-center min-h-[calc(100svh-72px)] transition-all duration-1000 ease-in-out ${current.id === 7 ? "p-0" : "px-5 sm:px-6 lg:px-14 py-0"}`}>
            <div
              className={`relative w-full flex items-center justify-center transition-all duration-1000 ease-in-out ${current.id === 7 ? "max-w-none" : "max-w-[1400px]"} h-[calc(100svh-72px)]`}
            >
            {previous ? (
              <StepScene
                key={`exit-${previous.id}`}
                id={previous.id}
                image={previous.image}
                alt={previous.alt}
                shape={previous.shape}
                align={previous.align}
                variant="exit"
                isInteractive={false}
              />
            ) : null}

            <StepScene
              key={`step-${current.id}`}
              id={current.id}
              image={current.image}
              alt={current.alt}
              shape={current.shape}
              align={current.align}
              variant={isAnimating ? "enter-active" : "idle"}
              onClick={goToNextStep}
              isInteractive={!isAnimating && !isLastStep}
            />

            {/* Real "Start the journey" button shown on the final hero scene.
                Sits over the baked-in graphic and scrolls into the content. */}
            {isLastStep && !isAnimating && (
              <button
                type="button"
                onClick={handleStartJourney}
                className="absolute left-1/2 -translate-x-1/2 bottom-[28%] z-30 rounded-full px-8 py-3 text-base font-semibold text-[#1a1a1a] shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, #FFE3DC 0%, #FEECE6 50%, #FDF6ED 100%)",
                }}
              >
                Start the journey
              </button>
            )}
          </div>
        </main>
      </div>
    </div>

    {/* The rest of the page (phone section, spreadsheets, map, etc.). Its top
        continues the hero's peach gradient (#FFE3DC → #FEECE6) and settles into
        the cream base, so the color flows seamlessly out of the hero showcase. */}
    <div
      id="content-section"
      className="relative z-10 overflow-x-hidden bg-[var(--color-cream)]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #FFE3DC 0%, #FEECE6 30%, var(--color-cream) 100%)",
      }}
    >
      {/* =========phone section============= */}

        <div className="grid grid-cols-2 my-8 items-center pb-20 justify-center">
          <div className="h-full relative">
            <div className="bg-[#E6CAC0]  rounded-[40px] h-full w-[40%]   absolute left-[30%] "></div>

            {/* ========================Card left============= */}
            <div className=" w-full flex flex-col justify-center space-y-3 items-center mt-4">
              <div className="bg-white relative w-[55%] rounded-lg shadow-lg z-10">
                <div className="flex  border-b-2 border-b-[#FEE3DC] justify-between px-3 py-2">
                  <p className="text-gray-400">McDonald's</p>
                  <p className="text-gray-400">Today, 11:17 PM</p>
                </div>
                <div className="flex   justify-between px-3 py-4">
                  <p className="">
                    {" "}
                    <span className="text-gray-400">−</span>{" "}
                    <span className="font-semibold">
                      <span className="text-sm align-top">₹</span>500
                    </span>
                  </p>
                  <p className="border flex bg-[#E6CAC0] px-2 py-1 rounded-xl">
                    <span>
                      <img src={burger} alt="burger" className="w-5 h-5" />
                    </span>
                    <span>Food & Drinks</span>
                  </p>
                </div>
              </div>

              <div className="bg-white relative w-[55%] rounded-lg shadow-lg z-10">
                <div className="flex  border-b-2 border-b-[#FEE3DC] justify-between px-3 py-2">
                  <p className="text-gray-400">Myntra</p>
                  <p className="text-gray-400">Yesterday, 5:31 PM</p>
                </div>
                <div className="flex   justify-between px-3 py-4">
                  <p className="">
                    {" "}
                    <span className="text-gray-400">−</span>{" "}
                    <span className="font-semibold">
                      <span className="text-sm align-top">₹</span>2,586
                    </span>
                  </p>
                  <p className="border flex bg-[#E6CAC0] px-2 py-1 rounded-xl">
                    <span>
                      <img src={shoping} alt="burger" className="w-5 h-5" />
                    </span>
                    <span>SHOPPING</span>
                  </p>
                </div>
              </div>

              <div className="bg-white relative w-[55%] rounded-lg shadow-lg z-10">
                <div className="flex  border-b-2 border-b-[#FEE3DC] justify-between px-3 py-2">
                  <p className="text-gray-400">Netflix</p>
                  <p className="text-gray-400">30 November, 12:15 AM</p>
                </div>
                <div className="flex   justify-between px-3 py-4">
                  <p className="">
                    {" "}
                    <span className="text-gray-400">−</span>{" "}
                    <span className="font-semibold">
                      <span className="text-sm align-top">₹</span>199
                    </span>
                  </p>
                  <p className="border flex bg-[#E6CAC0] px-2 py-1 rounded-xl">
                    <span>
                      <img src={netflix} alt="Netflix" className="w-5 h-5" />
                    </span>
                    <span>SUBSCRIPTION</span>
                  </p>
                </div>
              </div>

              <div className="bg-white relative w-[55%] rounded-lg shadow-lg z-10 mb-12">
                <div className="flex  border-b-2 border-b-[#FEE3DC] justify-between px-3 py-2">
                  <p className="text-gray-400">Uber</p>
                  <p className="text-gray-400">Today, 9:30 AM</p>
                </div>
                <div className="flex   justify-between px-3 py-4">
                  <p className="">
                    {" "}
                    <span className="text-gray-400">−</span>{" "}
                    <span className="font-semibold">
                      <span className="text-sm align-top">₹</span>169
                    </span>
                  </p>
                  <p className="border flex bg-[#E6CAC0] px-2 py-1 rounded-xl">
                    <span>
                      <img src={car} alt="car" className="w-5 h-5" />
                    </span>
                    <span>TRANSPORT</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================Card Rigth Side============================ */}

          <div className="w-[80%] ">
            <div className="h-full w-full flex items-center justify-center">
              <h1 className="text-5xl font-semibold FONT_INTER">Stop managing
                <br />
                suppliers manually.</h1>
            </div>

            <div className="flex gap-4">
              <p className="flex rounded-full bg-white px-3 py-2 font-semibold text-gray-600">
                <span>
                  <img src={eyeIcon} alt="burger" className="w-5 h-5" />
                </span>
                Live supplier updates
              </p>



              <p className="flex rounded-full bg-white px-3 py-2 font-semibold text-gray-600">
                <span>
                  <img src={eyeIcon} alt="burger" className="w-5 h-5" />
                </span>
                Real-time order visibility</p>
            </div>

            <p className="mt-4 text-gray-500 text-xl">Track suppliers, production timelines, payments, and shipments without fragmented communication across emails and spreadsheets.</p>
          </div>
        </div>

        {/* =============More than section====================== */}
        <div className="py-10">

          <div className="flex  flex-col items-center justify-center">
            <img src={icon} alt="icon"  />
            <h1 className=" text-center font-semibold FONT_INTER text-5xl">More than supplier <br />
              spreadsheets</h1>
            <p className="text-gray-500 text-xl">Not just the numbers, but the story as well</p>


          </div>

          {/* =============map and title section====================== */}

          <div className="grid grid-cols-2 mt-16 max-w-4xl mx-auto gap-4">
            {/* Left — supply chain map */}
            <div className="relative flex flex-col items-center border-r border-white">
              <div className="relative w-full flex justify-center px-6 pt-8 pb-4 min-h-[340px]">
                <img
                  src={map}
                  alt="Supply chain map"
                  className="w-full max-w-[300px] h-[280px] object-contain"
                />
                <div className="absolute  h-[100px] top-[38%] right-0 z-10 w-[180px] bg-white rounded-lg rounded-r-none px-4 py-3 shadow-lg">
                  <p className="text-gray-400 text-sm">Uber</p>
                  <p className="mt-2">
                    <span className="text-gray-400">−</span>{" "}
                    <span className="font-semibold text-2xl">
                      <span className="text-sm align-top">₹</span>385
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end px-6 pb-12 max-w-[260px] ml-auto pr-8">
                <img src={dukan} alt="" className="w-7 h-7 mb-3" />
                <p className="text-right text-gray-600 text-sm leading-relaxed">
                  Instantly identify supplier locations, production regions,
                  and logistics routes across your global supply chain.
                </p>
              </div>
            </div>

            {/* Right — category tags */}
            <div className="relative flex flex-col items-center border-l-1 border-white">
              <div className="relative w-full flex justify-center px-6 pt-8 pb-4 min-h-[340px]">
                <img
                  src={title}
                  alt="Expense categories"
                  className="w-full max-w-[300px] h-[280px] object-contain"
                />
                <div className="absolute h-[100px] top-[38%] left-0 z-10 w-[180px] bg-white rounded-lg rounded-l-none px-4 py-3 shadow-lg">
                  <p className="text-gray-400 text-sm text-right">
                    Today, 11:30 AM
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="text-gray-900 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                    </svg>
                    <span className="font-semibold text-sm tracking-wide">
                      TRANSPORT
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start px-6 pb-12 max-w-[260px] mr-auto pl-8">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="mb-3 text-gray-900"
                  aria-hidden="true"
                >
                  <ellipse cx="12" cy="6" rx="8" ry="3" />
                  <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
                  <ellipse cx="12" cy="18" rx="8" ry="3" />
                  <path d="M4 10c0 1.66 3.58 3 8 3s8-1.34 8-3M4 14c0 1.66 3.58 3 8 3s8-1.34 8-3" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
                <p className="text-left text-gray-600 text-sm leading-relaxed">
                  Organize sourcing, freight, warehousing, and production
                  workflows automatically across teams and regions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ============search section==================== */}
        <div className="py-20">
          <div className="flex flex-col items-center justify-center max-w-2xl mx-auto px-6">
            {/* App icon */}
            <img src={icon} alt="icon" className="w-9 h-9 mb-3" />

            {/* Heading line 1 */}
            <h1 className="text-center font-semibold FONT_INTER text-5xl">
              Search every
            </h1>

            {/* Search bar */}
            <div className="w-full my-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#5a534f] px-5 py-4 shadow-lg">
                <input
                  type="text"
                  placeholder="Container shipment"
                  className="w-full bg-transparent text-gray-200 placeholder:text-gray-300 outline-none border-l border-gray-400 pl-3"
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="shrink-0 text-gray-300 hover:text-white transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                    <path d="M21 3v6h-6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Heading line 2 */}
            <h1 className="text-center font-semibold FONT_INTER text-5xl">
              shipment instantly
            </h1>

            {/* Filter chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {["INCOMING", "OUTGOING", "TAGS", "TODAY", "THIS MONTH", "THIS WEEK"].map(
                (label) => (
                  <span
                    key={label}
                    className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/60 px-3 py-1.5 text-xs font-medium text-gray-500"
                  >
                    <span className="inline-block w-3 h-3 rounded-full border border-gray-300" />
                    {label}
                  </span>
                )
              )}
            </div>

            {/* Result cards */}
            <div className="relative w-full max-w-md mt-10">
              {/* Faint stacked card behind */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-20 rounded-2xl bg-white/50 shadow-md" />

              {/* Front result card */}
              <div className="relative bg-white rounded-2xl shadow-lg px-5 py-4 z-10">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-700">ABC Pvt ltd</p>
                  <p className="text-gray-400 text-sm">02 July, 07:20 PM</p>
                </div>
                <div className="flex justify-between items-center mt-3">
                  <p className="font-semibold text-2xl">
                    <span className="text-gray-400 align-top text-base">+</span>
                    <span className="text-sm align-top">₹</span>60,000
                  </p>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-xl bg-[#EEF1F6] px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-[#e4e8ef] transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-500" aria-hidden="true">
                      <path d="M3 13l1.5-4.5h15L21 13M3 13v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-5M3 13h18" />
                    </svg>
                    SHIP
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-center text-gray-500 mt-12 max-w-md">
              Instantly search suppliers, production records, shipments, and
              operational history across your entire global network.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
