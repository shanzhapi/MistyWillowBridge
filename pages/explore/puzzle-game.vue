<template>
	<view class="puzzle-game">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="back" @click="goBack">
				<text>←</text>
			</view>
			<view class="title">{{ puzzleTitle }}</view>
			<view class="timer">
				<text>{{ formatTime(time) }}</text>
			</view>
		</view>

		<!-- 游戏状态 -->
		<view class="game-status">
			<view class="moves">
				<text>步数: {{ moves }}</text>
			</view>
			<view class="level">
				<text>难度: {{ levelConfig.level }}×{{ levelConfig.level }}</text>
			</view>
		</view>

		<!-- 拼图区域 -->
		<view class="puzzle-container" :style="{ width: puzzleSize + 'rpx', height: puzzleSize + 'rpx' }">
			<view 
				v-for="(piece, index) in puzzlePieces" 
				:key="index"
				class="puzzle-piece"
				:class="{ 'empty': piece.isEmpty }"
				:style="{
					width: pieceSize + 'rpx',
					height: pieceSize + 'rpx',
					left: piece.x + 'rpx',
					top: piece.y + 'rpx',
					backgroundImage: `url(${imageUrl})`,
					backgroundPosition: piece.backgroundPosition
				}"
				@click="handlePieceClick(index)"
			>
				<text v-if="piece.isEmpty" class="empty-text"></text>
			</view>
		</view>

		<!-- 控制按钮 -->
		<view class="controls">
			<view class="control-button" @click="resetGame">
				<text>重新开始</text>
			</view>
			<view class="control-button" @click="hint">
				<text>提示</text>
			</view>
			<view class="control-button" @click="changeLevel">
				<text>更换难度</text>
			</view>
		</view>

		<!-- 完成提示 -->
		<view v-if="isCompleted" class="completion-modal">
			<view class="modal-content">
				<view class="modal-title">恭喜完成！</view>
				<view class="modal-info">
					<text>用时: {{ formatTime(time) }}</text>
					<text>步数: {{ moves }}</text>
				</view>
				<view class="modal-buttons">
					<view class="modal-button" @click="playAgain">再玩一次</view>
					<view class="modal-button" @click="goBack">返回</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imageUrl: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pintu.png',
				puzzleTitle: '赵州古桥拼图',
				level: 3,
				moves: 0,
				time: 0,
				timer: null,
				isCompleted: false,
				puzzlePieces: [],
				emptyIndex: 0
			}
		},
		computed: {
			levelConfig() {
				const configs = {
					3: { level: 3, size: 500 },
					4: { level: 4, size: 550 },
					5: { level: 5, size: 600 }
				}
				return configs[this.level] || configs[3]
			},
			puzzleSize() {
				return this.levelConfig.size
			},
			pieceSize() {
				return this.puzzleSize / this.levelConfig.level
			}
		},
		mounted() {
			this.startGame()
		},
		beforeDestroy() {
			if (this.timer) clearInterval(this.timer)
		},
		methods: {
			formatTime(seconds) {
				const mins = Math.floor(seconds / 60)
				const secs = seconds % 60
				return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
			},
			generatePuzzle() {
				const pieces = []
				const totalPieces = this.levelConfig.level * this.levelConfig.level

				for (let i = 0; i < totalPieces; i++) {
					const row = Math.floor(i / this.levelConfig.level)
					const col = i % this.levelConfig.level
					pieces.push({
						id: i,
						correctId: i,
						isEmpty: i === totalPieces - 1,
						x: col * this.pieceSize,
						y: row * this.pieceSize,
						backgroundPosition: `${-col * 100}% ${-row * 100}%`
					})
				}

				this.emptyIndex = totalPieces - 1
				return pieces
			},
			shufflePuzzle(pieces) {
				const shuffled = [...pieces]
				let inversions = 0

				do {
					for (let i = shuffled.length - 1; i > 0; i--) {
						const j = Math.floor(Math.random() * (i + 1))
						;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
					}

					inversions = 0
					for (let i = 0; i < shuffled.length; i++) {
						if (shuffled[i].isEmpty) continue
						for (let j = i + 1; j < shuffled.length; j++) {
							if (shuffled[j].isEmpty) continue
							if (shuffled[i].correctId > shuffled[j].correctId) {
								inversions++
							}
						}
					}
				} while (inversions % 2 !== 0)

				shuffled.forEach((piece, index) => {
					const row = Math.floor(index / this.levelConfig.level)
					const col = index % this.levelConfig.level
					piece.x = col * this.pieceSize
					piece.y = row * this.pieceSize
					if (piece.isEmpty) {
						this.emptyIndex = index
					}
				})

				return shuffled
			},
			startGame() {
				const pieces = this.generatePuzzle()
				this.puzzlePieces = this.shufflePuzzle(pieces)
				this.moves = 0
				this.time = 0
				this.isCompleted = false

				if (this.timer) clearInterval(this.timer)
				this.timer = setInterval(() => {
					this.time++
				}, 1000)
			},
			checkCompletion() {
				return this.puzzlePieces.every((piece, index) => piece.correctId === index)
			},
			handlePieceClick(index) {
				const piece = this.puzzlePieces[index]
				if (piece.isEmpty) return

				const emptyPiece = this.puzzlePieces[this.emptyIndex]
				const levelSize = this.levelConfig.level

				const pieceRow = Math.floor(index / levelSize)
				const pieceCol = index % levelSize
				const emptyRow = Math.floor(this.emptyIndex / levelSize)
				const emptyCol = this.emptyIndex % levelSize

				const isAdjacent =
					(pieceRow === emptyRow && Math.abs(pieceCol - emptyCol) === 1) ||
					(pieceCol === emptyCol && Math.abs(pieceRow - emptyRow) === 1)

				if (isAdjacent) {
					const pieces = this.puzzlePieces
					;[pieces[index], pieces[this.emptyIndex]] =
					[pieces[this.emptyIndex], pieces[index]]

					const tempX = piece.x
					const tempY = piece.y
					piece.x = emptyPiece.x
					piece.y = emptyPiece.y
					emptyPiece.x = tempX
					emptyPiece.y = tempY

					this.emptyIndex = index
					this.moves++

					if (this.checkCompletion()) {
						this.isCompleted = true
						if (this.timer) clearInterval(this.timer)
					}
				}
			},
			resetGame() {
				this.startGame()
			},
			hint() {
				uni.showToast({
					title: '提示：寻找可以移动的拼图块',
					icon: 'none'
				})
			},
			changeLevel() {
				const levels = [3, 4, 5]
				const currentIndex = levels.indexOf(this.level)
				const nextIndex = (currentIndex + 1) % levels.length
				this.level = levels[nextIndex]
				this.startGame()
			},
			playAgain() {
				this.startGame()
			},
			goBack() {
				if (this.timer) clearInterval(this.timer)
				uni.navigateBack()
			}
		}
	}
</script>

<style scoped>
.puzzle-game {
	min-height: 100vh;
	background-color: #eae4dc;
}

.header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 50rpx 30rpx 20rpx;
	background-color: #609374;
	color: #fff;
}

.back {
	width: 60rpx;
}

.back text {
	font-size: 32rpx;
	font-weight: bold;
}

.title {
	font-size: 28rpx;
	font-weight: bold;
}

.timer {
	font-size: 24rpx;
}

.game-status {
	display: flex;
	justify-content: space-around;
	padding: 20rpx;
	background-color: #fff;
	margin: 20rpx 30rpx;
	border-radius: 10rpx;
}

.moves, .level {
	font-size: 24rpx;
	color: #333;
}

.puzzle-container {
	position: relative;
	margin: 0 auto;
	background-color: #333;
	border-radius: 10rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.2);
}

.puzzle-piece {
	position: absolute;
	border: 1rpx solid rgba(255, 255, 255, 0.1);
	cursor: pointer;
	transition: all 0.2s ease;
}

.puzzle-piece:active {
	transform: scale(0.95);
}

.puzzle-piece.empty {
	background-color: #333;
	border: none;
	cursor: default;
}

.empty-text {
	color: #666;
	font-size: 24rpx;
}

.controls {
	display: flex;
	justify-content: space-around;
	padding: 30rpx;
}

.control-button {
	background-color: #609374;
	color: #fff;
	padding: 20rpx 40rpx;
	border-radius: 10rpx;
	font-size: 24rpx;
	font-weight: bold;
}

.completion-modal {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.5);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1000;
}

.modal-content {
	background-color: #fff;
	padding: 40rpx;
	border-radius: 20rpx;
	width: 80%;
	text-align: center;
}

.modal-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #609374;
	margin-bottom: 30rpx;
}

.modal-info {
	margin-bottom: 40rpx;
}

.modal-info text {
	display: block;
	font-size: 24rpx;
	color: #333;
	margin-bottom: 10rpx;
}

.modal-buttons {
	display: flex;
	justify-content: space-around;
}

.modal-button {
	background-color: #609374;
	color: #fff;
	padding: 20rpx 40rpx;
	border-radius: 10rpx;
	font-size: 24rpx;
	font-weight: bold;
}
</style>
