<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<text class="nav-item" @click="goToExplore">拼图</text>
			<text class="nav-item active">社区</text>
		</view>
		
		<!-- 社区内容区域 -->
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			goToExplore() {
				uni.navigateBack({
					delta: 1,
					success: function(res) {
						console.log('返回成功');
					},
					fail: function(err) {
						console.log('返回失败', err);
						uni.showToast({
							title: '返回失败',
							icon: 'none'
						});
					}
				});
			}
		}
	}
</script>

<style>
	.container {
		position: relative;
		width: 100%;
		min-height: 100vh;
		background-color: #f5f5f5;
	}
	
	.header {
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #609374;
		padding: 30rpx;
		color: #fff;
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
		background-color: #f0f0f0;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 10rpx;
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
	
	.section-title {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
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
		gap: 10rpx;
		margin-bottom: 15rpx;
	}
	
	.post-images image {
		width: 100%;
		height: 200rpx;
		border-radius: 5rpx;
		background-color: #f0f0f0;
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
		justify-content: flex-start;
		gap: 30rpx;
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
