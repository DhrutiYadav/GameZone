
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Gamepad2, Search, Menu, X } from "lucide-react";

function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const navLinks = [
		{ name: "Home", path: "/" },
		{ name: "Games", path: "/games" },
		{ name: "Discover", path: "/discover" },
		{ name: "News", path: "/news" },
		{ name: "Community", path: "/community" },
		{ name: "Support", path: "/support" },
	];

	const getNavLinkClass = ({ isActive }) =>
		`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
			isActive
				? "bg-purple-700/40 text-white border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
				: "text-gray-300 hover:text-fuchsia-400 hover:bg-purple-500/10"
		}`;

	return (
		<nav className="w-full bg-[#090511] border-b border-purple-900/40">
			<div className="max-w-[1500px] mx-auto px-6 lg:px-10">
				<div className="h-[75px] flex items-center justify-between gap-6">
					{/* Logo */}
					<Link to="/" className="flex items-center gap-3 shrink-0">
						<Gamepad2
							size={42}
							className="text-fuchsia-500 drop-shadow-[0_0_10px_#d946ef]"
						/>

						<span className="text-2xl md:text-3xl font-bold text-white">
							Game<span className="text-fuchsia-500">Zone</span>
						</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden lg:flex items-center gap-2">
						{navLinks.map((link) => (
							<NavLink
								key={link.path}
								to={link.path}
								end={link.path === "/"}
								className={getNavLinkClass}
							>
								{link.name}
							</NavLink>
						))}
					</div>

					{/* Search */}
					<div className="hidden md:flex items-center bg-[#171020] border border-purple-900/40 rounded-full px-4 py-2 w-52 xl:w-60 focus-within:border-fuchsia-500 transition-colors">
						<input
							type="text"
							placeholder="Search games..."
							className="bg-transparent outline-none text-white text-sm w-full placeholder:text-gray-400"
						/>

						<Search size={20} className="text-fuchsia-300 shrink-0" />
					</div>

					{/* Authentication Buttons */}
					<div className="hidden md:flex items-center gap-3 shrink-0">
						<button className="px-5 py-2 rounded-full border border-purple-300 text-white hover:bg-purple-500/20 transition-all">
							Login
						</button>

						<button className="px-5 py-2 rounded-full text-white font-semibold bg-gradient-to-r from-purple-600 to-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] hover:shadow-[0_0_25px_rgba(217,70,239,0.7)] hover:scale-105 transition-all">
							Sign Up
						</button>
					</div>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="lg:hidden text-fuchsia-400 p-2"
						aria-label="Toggle navigation menu"
						aria-expanded={isMenuOpen}
					>
						{isMenuOpen ? <X size={27} /> : <Menu size={27} />}
					</button>
				</div>

				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="lg:hidden pb-5 flex flex-col gap-3 border-t border-purple-900/40 pt-4">
						{navLinks.map((link) => (
							<NavLink
								key={link.path}
								to={link.path}
								end={link.path === "/"}
								onClick={() => setIsMenuOpen(false)}
								className={({ isActive }) =>
									`px-3 py-2 rounded-lg transition-all ${
										isActive
											? "bg-purple-700/40 text-white border border-purple-500/50"
											: "text-gray-300 hover:text-fuchsia-400 hover:bg-purple-500/10"
									}`
								}
							>
								{link.name}
							</NavLink>
						))}

						<div className="flex gap-3 pt-2">
							<button className="flex-1 py-2 rounded-full border border-purple-400 text-white">
								Login
							</button>

							<button className="flex-1 py-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white">
								Sign Up
							</button>
						</div>
					</div>
				)}
			</div>
		</nav>
	);
}

export default Navbar;
