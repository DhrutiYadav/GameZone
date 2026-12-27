import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Games from "./pages/Games";
import Discover from "./pages/Discover";
import News from "./pages/News";
import Community from "./pages/Community";
import Support from "./pages/Support";
import TicTacToe from "./components/Games/TicTacToe";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<MainLayout />}>
					<Route path="/" element={<Home />} />
					<Route path="/games" element={<Games />} />
					<Route path="/discover" element={<Discover />} />
					<Route path="/news" element={<News />} />
					<Route path="/community" element={<Community />} />
					<Route path="/support" element={<Support />} />
					<Route
						path="/client/src/components/Games/TicTacToe.jsx"
						element={<TicTacToe />}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
