import { Gamepad2, Crown, Headphones, Play } from "lucide-react";
import heroController from "../assets/hero-controller.png";

function Home() {
	return (
		<main className="min-h-screen bg-[#090511] text-white overflow-hidden">
			<section className="max-w-[1500px] mx-auto px-6 lg:px-10">
				<div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-6 ">
					{/* Left Content */}
					<div className="relative z-10">
						<div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 mb-7">
							<Gamepad2 size={17} className="text-fuchsia-400" />
							<span className="text-sm text-fuchsia-300">
								Online Mini Games Platform
							</span>
						</div>

						<h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.2] tracking-tight">
							Play Games.
							<span className="block mt-2 pb-2 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-400 bg-clip-text text-transparent">
								Anytime, Anywhere.
							</span>
						</h1>

						<p className="mt-7 max-w-xl text-gray-400 text-base sm:text-lg leading-relaxed">
							Discover a collection of fun, classic and multiplayer games. Play,
							compete and enjoy a great gaming experience on GameZone.
						</p>

						{/* Buttons */}
						<div className="flex flex-wrap items-center gap-4 mt-9">
							<a
								href="#featured-games"
								className="inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold text-white bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-[0_0_25px_rgba(192,38,211,0.4)] hover:shadow-[0_0_35px_rgba(192,38,211,0.7)] hover:scale-105 transition-all duration-300"
							>
								Explore Games
								<Play size={18} fill="currentColor" />
							</a>

							<a
								href="#signup"
								className="inline-flex items-center gap-3 rounded-full px-8 py-4 border border-purple-400/70 text-white hover:bg-purple-500/15 hover:border-fuchsia-400 transition-all duration-300"
							>
								<Gamepad2 size={19} />
								Join GameZone
							</a>
						</div>
					</div>

					{/* Right Gaming Illustration */}
					<div className="relative flex items-center justify-center min-h-[350px] lg:min-h-[480px]">
						{/* Background Glow */}
						<div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/20 rounded-full blur-[100px]" />

						{/* Decorative Icons */}
						<Crown
							size={48}
							className="absolute top-8 left-10 text-yellow-400/80 rotate-[-15deg]"
						/>

						<Headphones
							size={48}
							className="absolute top-10 right-10 text-fuchsia-400"
						/>

						<Play
							size={38}
							className="absolute left-5 top-1/2 text-purple-400 rotate-[-20deg]"
						/>

						{/* Controller */}
						<div className="relative z-10 flex items-center justify-center">
							<div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-fuchsia-500/40 blur-[2px] shadow-[0_0_70px_rgba(217,70,239,0.4)]" />

							{/* <Gamepad2
								className="w-64 h-64 sm:w-80 sm:h-80 text-fuchsia-400 drop-shadow-[0_0_20px_rgba(217,70,239,0.9)]"
								strokeWidth={1.1}
							/> */}

							<img
								src={heroController}
								alt="Neon 3D Gaming Controller"
								className="relative z-10 w-full max-w-[550px] object-contain drop-shadow-[0_0_35px_rgba(217,70,239,0.4)]"
							/>

						</div>

						{/* Bottom Neon Platform */}
						<div className="absolute bottom-10 w-64 sm:w-96 h-10 rounded-[50%] border-2 border-fuchsia-500 shadow-[0_0_20px_#d946ef,0_0_50px_rgba(168,85,247,0.5)]" />
					</div>
				</div>
			</section>
		</main>
	);
}

export default Home;
