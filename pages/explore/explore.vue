<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<text class="nav-item" :class="{ active: activeTab === 'puzzle' }" @click="switchTab('puzzle')">拼图</text>
			<text class="nav-item" :class="{ active: activeTab === 'community' }"
				@click="switchTab('community')">社区</text>
		</view>

		<!-- 拼图内容 -->
		<view v-if="activeTab === 'puzzle'" class="content">
			<!-- 积分和成就区域 -->
			<view class="points-section">
				<view class="points">
					<text class="points-label">当前积分</text>
					<view class="points-content">
						<text class="points-value">1,250</text>
						<text class="points-icon">★</text>
					</view>
				</view>
				<view class="achievements">
					<text class="achievements-label">拼图成就</text>
					<view class="badges">
						<view class="badge yellow">桥</view>
						<view class="badge green">柳</view>
						<view class="badge add">+3</view>
					</view>
				</view>
			</view>

			<!-- 图片区域 -->
			<view class="image-section">
				<view class="image-placeholder">
					<image class="main-image" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pintu.png" mode="aspectFill"></image>
					<view class="image-badge">国风典藏级</view>
					<text class="image-title">赵州古桥</text>
					<view class="image-desc">
						<text class="desc-item">一城一风景</text>
						<text class="desc-item">一桥一春秋</text>
					</view>
				</view>
			</view>

			<!-- 选择难度区域 -->
			<view class="difficulty-section">
				<text class="section-title">选择难度</text>
				<view class="difficulty-options">
					<view class="difficulty-item easy">
						<view class="difficulty-dot green"></view>
						<text class="difficulty-text">简单</text>
						<text class="difficulty-level">3×3</text>
					</view>
					<view class="difficulty-item medium">
						<view class="difficulty-dot yellow"></view>
						<text class="difficulty-text">中等</text>
						<text class="difficulty-level">4×4</text>
					</view>
					<view class="difficulty-item hard">
						<view class="difficulty-dot red"></view>
						<text class="difficulty-text">困难</text>
						<text class="difficulty-level">5×5</text>
					</view>
				</view>
			</view>

			<!-- 按钮区域 -->
			<view class="button-section">
				<view class="start-button" @click="startPuzzleGame">开始挑战</view>
				<view class="secondary-buttons">
					<view class="secondary-button">查看规则</view>
					<view class="secondary-button">偏好设置</view>
				</view>
			</view>
		</view>

		<!-- 社区内容 -->
		<view v-if="activeTab === 'community'" class="content">
			<!-- 社区内容区域 -->
			<view class="community-content">
				<!-- 圈子图标 -->
				<view class="circles">
					<view class="circle-item" @click="goToShejiquan()">
						<view class="circle-icon">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/sheji.png" mode="aspectFit"></image>
						</view>
						<text class="circle-name">设计圈</text>
					</view>
					<view class="circle-item" @click="goToYouxiquan()">
						<view class="circle-icon">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxi.png" mode="aspectFit"></image>
						</view>
						<text class="circle-name">游戏圈</text>
					</view>
					<view class="circle-item" @click="goToAiChat()">
						<view class=" circle-icon">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dayi.png" mode="aspectFit"></image>
						</view>
						<text class="circle-name">答疑圈</text>
					</view>
				</view>

				<!-- 热门话题 -->
				<view class="hot-topics">
					<view class="section-header">
						<text class="section-title">热门话题</text>
						<text class="more">更多></text>
					</view>
					<view class="topics-container">
						<view class="topic-tag"># 我是家乡推荐官</view>
						<view class="topic-tag"># 最美古桥</view>
						<view class="topic-tag"># 中式美学</view>
						<view class="topic-tag"># 旅途中的风景</view>
					</view>
				</view>

				<!-- 社区帖子 -->
				<view class="posts">
					<!-- 第一个帖子 -->
					<view class="post-item">
						<view class="post-header">
							<view class="user-avatar">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pintu.png" mode="aspectFill"></image>
							</view>
							<view class="user-info">
								<text class="username">壹两</text>
								<text class="post-time">28分钟前</text>
							</view>
							<view class="share-btn">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang.png" mode="aspectFit"></image>
							</view>
						</view>
						<text class="post-title">看《姑苏繁华图》中的桥梁盛景</text>
						<view class="post-images">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang1.png" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang2.png" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang3.png" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang4.png" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang5.png" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang6.png" mode="aspectFill"></image>
						</view>
						<view class="post-stats">
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shoucang.png" mode="aspectFit"></image>
								<text>5</text>
							</view>
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pinglunqu.png" mode="aspectFit"></image>
								<text>126</text>
							</view>
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
								<text>161</text>
							</view>
						</view>
					</view>

					<!-- 第二个帖子 -->
					<view class="post-item">
						<view class="post-header">
							<view class="user-avatar">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian2.png" mode="aspectFill"></image>
							</view>
							<view class="user-info">
								<text class="username">思源的行走日记</text>
								<text class="post-time">3小时前</text>
							</view>
							<view class="share-btn">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/fenxiang.png" mode="aspectFit"></image>
							</view>
						</view>
						<text class="post-title">天台永福桥：我找到了孟浩然诗中的古桥</text>
						<view class="post-images">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping1.jpg" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping2.jpg" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping3.jpg" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping4.jpg" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping5.jpg" mode="aspectFill"></image>
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping6.jpg" mode="aspectFill"></image>
						</view>
						<view class="post-stats">
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shoucang.png" mode="aspectFit"></image>
								<text>12</text>
							</view>
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pinglunqu.png" mode="aspectFit"></image>
								<text>45</text>
							</view>
							<view class="stat-item">
								<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
								<text>89</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				activeTab: 'puzzle'
			}
		},
		methods: {
			switchTab(tab) {
				this.activeTab = tab
			},
			goToAiChat() {
				uni.navigateTo({
					url: '/subPages/pages/AIchat/AIchat'
				})
			},
			startPuzzleGame() {
				uni.navigateTo({
					url: '/pages/explore/puzzle-game'
				})
			},
			goToShejiquan() {
				uni.navigateTo({
					url: '/subPages/pages/shejiquan/shejiquan'
				})
			},
			goToYouxiquan() {
				uni.navigateTo({
					url: '/subPages/pages/youxiquan/youxiquan'
				})
			}
		}
	}
</script>

<style>
	.container {
		position: relative;
		width: 100%;
		min-height: 100vh;
		background-color: #eae4dc;
	}

	.header {
		position: sticky;
		top: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #609374;
		padding: 30rpx;
		color: #fff;
		z-index: 100;
	}

	.nav-item {
		font-size: 32rpx;
		margin: 0 40rpx;
		padding: 10rpx 0;
		position: relative;
	}

	.nav-item.active {
		font-weight: bold;
	}

	.nav-item.active::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 3rpx;
		background-color: #fff;
	}

	.points-section {
		height: 150rpx;
		background-color: #fff;
		margin: 40rpx 30rpx;
		padding: 20rpx;
		border-radius: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.points {
		display: flex;
		flex-direction: column;
	}

	.points-label {
		font-size: 24rpx;
		color: #738d78;
		margin-bottom: 10rpx;
	}

	.points-content {
		display: flex;
		align-items: baseline;
	}

	.points-value {
		font-size: 40rpx;
		font-weight: bold;
		color: #738d78;
		margin-right: 10rpx;
	}

	.points-icon {
		font-size: 32rpx;
		color: #ffd700;
	}

	.achievements {
		display: flex;
		flex-direction: column;
	}

	.achievements-label {
		font-size: 24rpx;
		color: #738d78;
		margin-bottom: 20rpx;
		margin-left: 20rpx;
	}

	.badges {
		display: flex;
		align-items: center;
	}

	.badge {
		width: 40rpx;
		height: 40rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		border-radius: 50%;
		font-size: 20rpx;
		font-weight: bold;
		margin-left: 10rpx;
	}

	.badge.yellow {
		background-color: #ffd700;
		color: #333;
	}

	.badge.green {
		background-color: #4caf50;
		color: #fff;
	}

	.badge.add {
		background-color: #e0e0e0;
		color: #666;
		font-size: 16rpx;
	}

	.image-section {
		margin: 0 30rpx;
		border-radius: 20rpx;
		overflow: hidden;
		position: relative;
		height: 550rpx;
	}

	.image-placeholder {
		width: 100%;
		height: 100%;
		position: relative;
		overflow: hidden;
	}

	.main-image {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
	}

	.image-badge {
		position: absolute;
		top: 20rpx;
		left: 20rpx;
		border: white solid 2rpx;
		padding: 10rpx 20rpx;
		border-radius: 20rpx;
		font-size: 20rpx;
		color: #609374;
		font-weight: bold;
		z-index: 1;
	}

	.loading-dot {
		width: 50rpx;
		height: 50rpx;
		border-radius: 50%;
		background-color: #999;
		margin: 20rpx 0;
		z-index: 1;
	}

	.image-title {
		position: absolute;
		bottom: 60rpx;
		left: 30rpx;
		font-size: 48rpx;
		font-weight: bold;
		color: #fff;
		z-index: 1;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
	}

	.image-desc {
		position: absolute;
		bottom: 30rpx;
		left: 30rpx;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		z-index: 1;
	}

	.desc-item {
		font-size: 20rpx;
		color: #fff;
		margin: 0 10rpx;
		z-index: 1;
		text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.5);
	}

	.difficulty-section {
		margin: 30rpx;
	}

	.section-title {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
		display: block;
		margin-bottom: 20rpx;
	}

	.difficulty-options {
		display: flex;
		justify-content: space-between;
	}

	.difficulty-item {
		flex: 1;
		background-color: #fff;
		border-radius: 15rpx;
		padding: 30rpx 20rpx;
		margin: 0 10rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.difficulty-dot {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		margin-bottom: 15rpx;
	}

	.difficulty-dot.green {
		background-color: #8eeaa5;
	}

	.difficulty-dot.yellow {
		background-color: #e7c864;
	}

	.difficulty-dot.red {
		background-color: #dd5b66;
	}

	.difficulty-text {
		font-size: 24rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.difficulty-level {
		font-size: 20rpx;
		color: #666;
	}

	.button-section {
		margin: 0 30rpx 30rpx;
	}

	.start-button {
		background-color: #609374;
		color: #fff;
		font-size: 32rpx;
		font-weight: bold;
		padding: 25rpx;
		border-radius: 15rpx;
		text-align: center;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.secondary-buttons {
		display: flex;
		justify-content: space-between;
	}

	.secondary-button {
		flex: 1;
		background-color: #fff;
		color: #609374;
		font-size: 28rpx;
		padding: 20rpx;
		border-radius: 15rpx;
		text-align: center;
		margin: 0 10rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.content {
		padding: 0rpx;
	}

	.community-content {
		min-height: 600rpx;
		background-color: #eae4dc;
		border-radius: 20rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	/* 圈子样式 */
	.circles {
		display: flex;
		justify-content: space-around;
		margin-bottom: 30rpx;

	}

	.circle-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.circle-icon {
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.circle-icon image {
		width: 60rpx;
		height: 60rpx;
	}

	.circle-name {
		font-size: 24rpx;
		color: #333;
	}

	/* 热门话题样式 */
	.hot-topics {
		margin-bottom: 30rpx;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.more {
		font-size: 24rpx;
		color: #609374;
	}

	.topics-container {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
	}

	.topic-tag {
		background-color: #f0f0f0;
		padding: 10rpx 20rpx;
		border-radius: 20rpx;
		font-size: 24rpx;
		color: #609374;
	}

	/* 帖子样式 */
	.posts {
		margin-top: 20rpx;
	}

	.post-item {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 20rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.post-header {
		display: flex;
		align-items: center;
		margin-bottom: 15rpx;
	}

	.user-avatar {
		width: 60rpx;
		height: 60rpx;
		border-radius: 50%;
		background-color: #f0f0f0;
		margin-right: 15rpx;
	}

	.user-avatar image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}

	.user-info {
		flex: 1;
	}

	.username {
		font-size: 26rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 5rpx;
	}

	.post-time {
		font-size: 20rpx;
		color: #999;
		display: block;
	}

	.share-btn {
		width: 40rpx;
		height: 40rpx;
	}

	.share-btn image {
		width: 100%;
		height: 100%;
	}

	.post-title {
		font-size: 26rpx;
		color: #333;
		margin-bottom: 15rpx;
		line-height: 36rpx;
	}

	.post-images {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: repeat(2, 200rpx);
		gap: 10rpx;
		margin-bottom: 15rpx;
	}

	.post-images image {
		width: 100%;
		height: 100%;
		border-radius: 5rpx;
		background-color: #f0f0f0;
		object-fit: cover;
	}

	.post-images.single-image {
		grid-template-columns: 1fr;
	}

	.post-images.single-image image {
		height: 300rpx;
	}

	.post-stats {
		display: flex;
		align-items: center;
		justify-content: space-evenly;
		gap: 10rpx;
	}

	.stat-item {
		display: flex;
		align-items: center;
		gap: 5rpx;
	}

	.stat-item image {
		width: 24rpx;
		height: 24rpx;
	}

	.stat-item text {
		font-size: 20rpx;
		color: #666;
	}
</style>
