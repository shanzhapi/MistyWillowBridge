<template>
	<view class="container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-top">
				<view class="back-btn" @click="goBack">
					<text>< 游戏圈</text>
				</view>
			</view>

			<!-- 分类标签页 -->
			<view class="tab-bar">
				<view class="tab-item" :class="{ active: activeTab === 'classify' }" @click="switchTab('classify')">分类</view>
				<view class="tab-item" :class="{ active: activeTab === 'collect' }" @click="switchTab('collect')">收藏</view>
			</view>
		</view>

		<!-- 分类页面内容 -->
		<view v-if="activeTab === 'classify'" class="content">
			<!-- 休闲益智部分 -->
			<view class="section">
				<view class="section-header">
					<text class="section-title">休闲益智</text>
					<text class="more">更多></text>
				</view>
				<view class="gallery-grid">
					<view class="gallery-item" v-for="(item, index) in galleryItems" :key="index">
						<image :src="item.image" mode="aspectFill"></image>
						<text class="gallery-name">{{ item.name }}</text>
					</view>
				</view>
			</view>

			<!-- 脑洞大开部分 -->
			<view class="section">
				<view class="section-header">
					<text class="section-title">脑洞大开</text>
					<text class="more">更多></text>
				</view>
				<view class="gallery-grid">
					<view class="gallery-item" v-for="(item, index) in galleryItems2" :key="index">
						<image :src="item.image" mode="aspectFill"></image>
						<text class="gallery-name">{{ item.name }}</text>
					</view>
				</view>
			</view>

			<!-- 模拟建造部分 -->
			<view class="section">
				<view class="section-header">
					<text class="section-title">模拟建造</text>
					<text class="more">更多></text>
				</view>
				<view class="gallery-grid">
					<view class="gallery-item" v-for="(item, index) in galleryItems3" :key="index">
						<image :src="item.image" mode="aspectFill"></image>
						<text class="gallery-name">{{ item.name }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 收藏页面内容 -->
		<view v-if="activeTab === 'collect'" class="content">
			<view class="empty-state">
				<text class="empty-text">您还没有收藏任何内容</text>
				<view class="back-to-browse" @click="switchTab('classify')">
					<text>返回浏览</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				activeTab: 'classify',
				galleryItems: [
					{
						name: '玩转拼图',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan1.png'
					},
					{
						name: '开心消消乐',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan2.png'
					},
					{
						name: '一起来搭桥',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan3.png'
					}
				],
				galleryItems2: [
					{
						name: '古迹寻宝',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan4.png'
					},
					{
						name: '榫卯',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan5.png'
					},
					{
						name: '经营大师',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan6.png'
					}
				],
				galleryItems3: [
					{
						name: '建筑大师',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan7.png'
					},
					{
						name: '修复师',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan8.png'
					},
					{
						name: '桥梁工坊',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/youxiquan9.png'
					}
				]
			}
		},
		methods: {
			switchTab(tab) {
				this.activeTab = tab
			},
			goBack() {
				uni.navigateBack()
			}
		}
	}
</script>

<style scoped>
	.container {
		position: relative;
		width: 100%;
		min-height: 100vh;
		background-color: white;
		display: flex;
		flex-direction: column;
	}

	/* 顶部导航栏样式 */
	.header {
		background-color: white;
		color: #fff;
		padding-top: 20rpx;
		padding-bottom: 0;
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.header-top {
		padding: 20rpx 30rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 60rpx;
	}

	.back-btn {
		font-size: 38.6rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 56.14rpx;
		color: rgba(0, 0, 0, 1);
		text-align: left;
		vertical-align: top;
		padding: 10rpx 0;
		display: flex;
		align-items: center;
	}

	/* 标签页样式 */
	.tab-bar {
		width: 243.86rpx;
		height: 66.67rpx;
		margin: auto;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #fff;
		border-bottom: 1rpx solid #e0e0e0;
	}

	.tab-item {
		flex: 1;
		padding: 16rpx 20rpx;
		text-align: center;
		font-size: 28rpx;
		color: #666;
		border-bottom: 2rpx solid transparent;
		transition: all 0.3s ease;
	}

	.tab-item.active {
		color: #fff;
		background-color: #609374;
		border-bottom-color: transparent;
		font-weight: bold;
	}

	/* 内容区域样式 */
	.content {
		flex: 1;
		padding: 30rpx;
		overflow-y: auto;
	}

	/* 分类部分样式 */
	.section {
		margin-bottom: 40rpx;
		background-color: #fff;
		border-radius: 15rpx;
		padding: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
		padding-bottom: 15rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.section-title {
		font-size: 35.09rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 50.88rpx;
		color: rgba(96, 147, 116, 1);
		text-align: left;
		vertical-align: top;
	}

	.more {
		font-size: 24rpx;
		color: #999;
	}

	/* 图片库网格 */
	.gallery-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20rpx;
	}

	.gallery-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		background-color: #f0e4d8;
		border-radius: 15rpx;
		padding: 15rpx;
		overflow: hidden;
	}

	.gallery-item image {
		width: 100%;
		height: 180rpx;
		object-fit: cover;
		border-radius: 12rpx;
		margin-bottom: 10rpx;
	}

	.gallery-name {
		font-size: 24rpx;
		color: #333;
		text-align: center;
		font-weight: 500;
	}

	/* 内容网格（桥音阁） */
	.content-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 15rpx;
	}

	.content-item {
		display: flex;
		flex-direction: column;
	}

	.item-image-wrapper {
		position: relative;
		border-radius: 12rpx;
		overflow: hidden;
		margin-bottom: 10rpx;
	}

	.item-image-wrapper image {
		width: 100%;
		height: 210.53rpx;
		object-fit: cover;
	}

	.duration {
		position: absolute;
		bottom: 8rpx;
		left: 8rpx;
		background-color: rgba(0, 0, 0, 0.5);
		color: #fff;
		padding: 4rpx 8rpx;
		border-radius: 4rpx;
		font-size: 18rpx;
		font-weight: bold;
	}

	.item-title {
		font-size: 20rpx;
		color: #333;
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	/* 故事会网格 */
	.story-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20rpx;
	}

	.story-item {
		display: flex;
		flex-direction: column;
		border-radius: 12rpx;
		overflow: hidden;
	}

	.story-item image {
		width: 100%;
		height: 200rpx;
		object-fit: cover;
		border-radius: 12rpx;
		margin-bottom: 8rpx;
	}

	.story-title {
		font-size: 22rpx;
		color: #333;
		line-height: 1.3;
		text-align: center;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	/* 空状态样式 */
	.empty-state {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		height: 400rpx;
		gap: 30rpx;
	}

	.empty-text {
		font-size: 28rpx;
		color: #999;
	}

	.back-to-browse {
		background-color: #609374;
		color: #fff;
		padding: 15rpx 40rpx;
		border-radius: 30rpx;
		font-size: 26rpx;
	}
</style>
