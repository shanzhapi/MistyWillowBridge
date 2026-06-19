<template>
	<view class="shibieguan">
		<!-- 顶部导航区 -->
		<view class="top">
			<view class="top-left">
				<text @click="goBack" class="back-icon">←</text>
			</view>
			<view class="top-middle">
				<text class="title">识别馆</text>
			</view>
			<view class="top-right">
				<uni-icons type="search" size="24" color="white" @click="goToSearch()"></uni-icons>
			</view>
		</view>

		<!-- Tab切换区 -->
		<view class="tab-container">
			<view class="tab-item" :class="{ active: activeTab === 0 }" @click="activeTab = 0">
				<text>造型识别</text>
				<view v-if="activeTab === 0" class="tab-underline"></view>
			</view>
			<view class="tab-item" :class="{ active: activeTab === 1 }" @click="activeTab = 1">
				<text>材质识别</text>
				<view v-if="activeTab === 1" class="tab-underline"></view>
			</view>
		</view>

		<!-- 内容区 -->
		<view class="content">
			<!-- 造型识别 Tab -->
			<view v-if="activeTab === 0" class="tab-content">
				<!-- 造型·拱桥 -->
				<view class="card-section">
					<view class="section-title">造型·拱桥</view>
					<view class="card-item" @click="navigateToDetail('gongjiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan1.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
						</view>
					</view>
				</view>

				<!-- 造型·梁桥 -->
				<view class="card-section">
					<view class="section-title">造型·梁桥</view>
					<view class="card-item" @click="navigateToDetail('liangqiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan2.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
						</view>
					</view>
				</view>

				<!-- 造型·廊桥 -->
				<view class="card-section">
					<view class="section-title">造型·廊桥</view>
					<view class="card-item" @click="navigateToDetail('langqiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan3.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
						</view>
					</view>
				</view>
			</view>

			<!-- 材质识别 Tab -->
			<view v-if="activeTab === 1" class="tab-content">
				<!-- 造型·拱桥 -->
				<view class="card-section">
					<view class="section-title">材质·木桥</view>
					<view class="card-item" @click="navigateToDetail('gongjiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan4.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
						</view>
					</view>
				</view>
				
				<!-- 造型·梁桥 -->
				<view class="card-section">
					<view class="section-title">材质·石桥</view>
					<view class="card-item" @click="navigateToDetail('liangqiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan5.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
						</view>
					</view>
				</view>
				
				<!-- 造型·廊桥 -->
				<view class="card-section">
					<view class="section-title">材质·木石结构</view>
					<view class="card-item" @click="navigateToDetail('langqiao')">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shibieguan6.png" mode="aspectFill"></image>
						<view class="card-overlay">
							<!-- <text class="more-text">更多 ></text> -->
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
				activeTab: 0
			}
		},
		onLoad() {
			// 页面加载时的初始化
		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				})
			},
			handleSearch() {
				uni.showToast({
					title: '搜索功能',
					icon: 'none'
				})
			},
			navigateToDetail(type) {
				uni.showToast({
					title: '跳转到 ' + type + ' 详情页',
					icon: 'none'
				})
				// TODO: 后续可以根据type参数跳转到具体的详情页
				// uni.navigateTo({
				// 	url: '/pages/shibieguan/detail?type=' + type
				// })
			},
			goToSearch() {
				uni.navigateTo({
					url: '/pages/index/search'
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.shibieguan {
		width: 100%;
		min-height: 100vh;
		background-color: #fffefb;
	}

	/* 顶部导航区 */
	.top {
		width: 100%;
		height: 4rem;
		background-color: #609374;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 4rem 1rem 2rem 1rem;
		box-sizing: border-box;
	}

	.top-left,
	.top-right {
		width: 2rem;
		height: 2rem;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	.back-icon,
	.search-icon {
		font-size: 1.5rem;
		color: #fff;
		font-weight: bold;
	}

	.top-middle {
		flex: 1;
		text-align: center;
	}

	.title {
		font-size: 1.25rem;
		color: #fff;
		font-weight: 600;
	}

	/* Tab切换区 */
	.tab-container {
		width: 100%;
		height: 3.5rem;
		display: flex;
		background-color: #fffefb;
		border-bottom: 1px solid #e0e0e0;
	}

	.tab-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		position: relative;
		font-size: 1rem;
		color: #999;
		font-weight: 500;
	}

	.tab-item.active {
		color: #609374;
	}

	.tab-underline {
		position: absolute;
		bottom: 0;
		width: 50%;
		height: 3px;
		background-color: #fffefb;
		border-radius: 2px;
	}

	/* 内容区 */
	.content {
		width: 100%;
		padding: 1.5rem;
		box-sizing: border-box;
		background-color: #fffefb;
	}

	.tab-content {
		width: 100%;
	}

	/* 卡片区域 */
	.card-section {
		margin-bottom: 2rem;
	}

	.section-title {
		font-size: 1.1rem;
		color: #333;
		font-weight: 600;
		margin-bottom: 1rem;
		padding-left: 0.5rem;
		border-left: 4px solid #609374;
	}

	.card-item {
		width: 100%;
		height: 12rem;
		background-color: #f5f5f5;
		border-radius: 12px;
		overflow: hidden;
		position: relative;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		transition: transform 0.3s ease;
	}

	.card-item:active {
		transform: scale(0.98);
	}

	.card-item image {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.card-overlay {
		position: absolute;
		bottom: 1rem;
		right: 1rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.more-text {
		color: #fff;
		font-size: 0.95rem;
		font-weight: 500;
	}

	/* 空状态 */
	.empty-state {
		width: 100%;
		height: 20rem;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #999;
		font-size: 1rem;
	}
</style>
