import React, { useState, useEffect } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
const TicTacToe = () => {
	const winningCombinations = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	const [board, setBoard] = useState(Array(9).fill(""));
	const [currentPlayer, setCurrentPlayer] = useState("X");

	const [scores, setScores] = useState({
		X: 0,
		O: 0,
		draws: 0,
	});

	const [playerNames, setPlayerNames] = useState({
		X: "Player X",
		O: "Player O",
	});

	const [gameOver, setGameOver] = useState(false);
	const [winner, setWinner] = useState(null);
	const [winningCells, setWinningCells] = useState([]);

	const [showConfetti, setShowConfetti] = useState(false);

	useEffect(() => {
		if (!winner) {
			setShowConfetti(false);
			return;
		}

		setShowConfetti(true);

		const timer = setTimeout(() => {
			setShowConfetti(false);
		}, 3000);

		return () => clearTimeout(timer);
	}, [winner]);

	// Update player names anytime
	const handleNameChange = (player, value) => {
		setPlayerNames((prevNames) => ({
			...prevNames,
			[player]: value,
		}));
	};

	// Get player name
	const getPlayerName = (player) => {
		return playerNames[player].trim() || `Player ${player}`;
	};

	// Check winner
	const checkWinner = (updatedBoard) => {
		for (const combination of winningCombinations) {
			const [a, b, c] = combination;

			if (
				updatedBoard[a] &&
				updatedBoard[a] === updatedBoard[b] &&
				updatedBoard[a] === updatedBoard[c]
			) {
				return {
					player: updatedBoard[a],
					combination,
				};
			}
		}

		return null;
	};

	// Handle cell click
	const handleCellClick = (index) => {
		if (board[index] || gameOver) return;

		const updatedBoard = [...board];
		updatedBoard[index] = currentPlayer;

		setBoard(updatedBoard);

		const gameResult = checkWinner(updatedBoard);

		// Winner found
		if (gameResult) {
			setWinner(gameResult.player);
			setWinningCells(gameResult.combination);
			setGameOver(true);

			setScores((prevScores) => ({
				...prevScores,
				[gameResult.player]: prevScores[gameResult.player] + 1,
			}));

			return;
		}

		// Draw
		if (updatedBoard.every((cell) => cell !== "")) {
			setGameOver(true);

			setScores((prevScores) => ({
				...prevScores,
				draws: prevScores.draws + 1,
			}));

			return;
		}

		setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
	};

	// Restart game
	// Start a new round (keep scores)
	const handleNewRound = () => {
		setBoard(Array(9).fill(""));
		setCurrentPlayer("X");
		setGameOver(false);
		setWinner(null);
		setWinningCells([]);
	};

	// Restart the entire game (reset scores too)
	const handleRestart = () => {
		handleNewRound();

		setScores({
			X: 0,
			O: 0,
			draws: 0,
		});
	};

	return (
		<div className="min-h-screen bg-[#0f0b1a] text-white px-4 py-6">
			<div className="max-w-6xl w-full mx-auto">
				<div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] gap-8 items-start">
					{/* Left: Players */}
					<div className="space-y-5 md:mt-44">
						{/* Player X */}
						<div
							// className="bg-[#211936] border border-purple-500/30 rounded-xl p-6 text-center"
							className={`bg-[#211936] border rounded-xl p-6 text-center transition-all duration-300 ${
								currentPlayer === "X" && !gameOver
									? "border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.35)]"
									: "border-purple-500/30"
							}`}
						>
							<h2 className="text-purple-500 text-2xl font-bold">X</h2>

							<input
								type="text"
								value={playerNames.X}
								onChange={(e) => handleNameChange("X", e.target.value)}
								maxLength={20}
								placeholder="Enter Player X name"
								aria-label="Player X name"
								className="w-full mt-2 text-center font-semibold text-lg bg-transparent text-white outline-none border-b border-transparent focus:border-purple-500 placeholder:text-gray-500"
							/>
						</div>

						{/* Player O */}
						<div
							className={`bg-[#211936] border rounded-xl p-6 text-center transition-all duration-300 ${
								currentPlayer === "O" && !gameOver
									? "border-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.35)]"
									: "border-pink-400/30"
							}`}
						>
							<h2 className="text-pink-400 text-2xl font-bold">O</h2>

							<input
								type="text"
								value={playerNames.O}
								onChange={(e) => handleNameChange("O", e.target.value)}
								maxLength={20}
								placeholder="Enter Player O name"
								aria-label="Player O name"
								className="w-full mt-2 text-center font-semibold text-lg bg-transparent text-white outline-none border-b border-transparent focus:border-pink-400 placeholder:text-gray-500"
							/>
						</div>
					</div>

					{/* Center: Game */}
					<div className="text-center relative">
						{showConfetti && (
							<div className="absolute inset-0 z-20 pointer-events-none">
								<DotLottieReact
									src="/animations/confetti.lottie"
									autoplay
									loop={false}
									style={{
										width: "100%",
										height: "100%",
									}}
								/>
							</div>
						)}
						<h1 className="text-4xl md:text-5xl font-bold mb-3">Tic-Tac-Toe</h1>

						<p className="text-gray-400 mb-8">
							Challenge your opponent and get three in a row!
						</p>
						<div className={`relative ${gameOver ? "celebration-pop" : ""}`}>
							

							{/* Winner / Draw Message */}
							<p className="text-gray-300 text-lg mb-5">
								{winner ? (
									<span
										className={
											winner === "X" ? "text-purple-500" : "text-pink-400"
										}
									>
										{getPlayerName(winner)} Wins! 🎉
									</span>
								) : gameOver ? (
									<span className="text-white">It's a Draw!</span>
								) : (
									<>
										Your Turn:
										<span
											className={`font-bold ml-2 ${
												currentPlayer === "X"
													? "text-purple-500"
													: "text-pink-400"
											}`}
										>
											{getPlayerName(currentPlayer)}
										</span>
									</>
								)}
							</p>

							{/* Play Again Button */}
							{gameOver && (
								<button
									type="button"
									onClick={handleNewRound}
									className="mb-5 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-xl transition duration-300"
								>
									Play Again
								</button>
							)}
						</div>

						{/* 3x3 Board */}
						<div className="grid grid-cols-3 max-w-sm mx-auto">
							{board.map((cell, index) => (
								<button
									key={index}
									type="button"
									onClick={() => handleCellClick(index)}
									disabled={cell !== "" || gameOver}
									className={`aspect-square border border-white flex items-center justify-center
                  transition-all duration-300
                  ${
										winningCells.includes(index)
											? winner === "X"
												? "bg-purple-500/30 shadow-[inset_0_0_25px_rgba(168,85,247,0.5)]"
												: "bg-pink-400/30 shadow-[inset_0_0_25px_rgba(244,114,182,0.5)]"
											: "hover:bg-purple-500/10"
									}
                  disabled:cursor-not-allowed`}
								>
									<span
										className={`text-5xl font-bold ${
											cell === "X"
												? "text-purple-500"
												: cell === "O"
													? "text-pink-400"
													: ""
										}`}
									>
										{cell}
									</span>
								</button>
							))}
						</div>
					</div>

					{/* Right: Scoreboard */}
					<div className="bg-[#211936] rounded-xl p-6 md:mt-44">
						<h2 className="text-xl font-bold text-center mb-6">Scoreboard</h2>

						<div className="space-y-5">
							<div className="text-center">
								<h3 className="text-purple-500 text-3xl font-bold">
									{scores.X}
								</h3>
								<p className="text-gray-400 text-sm">{getPlayerName("X")}</p>
							</div>

							<div className="text-center">
								<h3 className="text-white text-3xl font-bold">
									{scores.draws}
								</h3>
								<p className="text-gray-400 text-sm">Draws</p>
							</div>

							<div className="text-center">
								<h3 className="text-pink-400 text-3xl font-bold">{scores.O}</h3>
								<p className="text-gray-400 text-sm">{getPlayerName("O")}</p>
							</div>
						</div>

						<div className="space-y-3 mt-7">
							<button
								type="button"
								onClick={handleNewRound}
								className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition duration-300"
							>
								+ New Round
							</button>

							<button
								type="button"
								onClick={handleRestart}
								className="w-full bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/10 font-semibold py-3 rounded-xl transition duration-300"
							>
								↻ Restart Game
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TicTacToe;
