<template>
	<view class="container">
		<!-- 搜索框 -->
		<view class="search-box">
			<input type="text" placeholder="搜索" @click="goToSearch()">
		</view>
		<!-- 卡片区域 -->
		<view class="card-list">
			<!-- 卡片-->
			<view class="card" :style="'background-image: url(' + item.backimg + ')'" v-for="(item,index) in discoverList"
				:key="index">
				<text class="card-title-overlay">{{item.title}}</text>
				<view class="card-content">
					<text class="card-desc">{{item.title}}</text>
					<text class="card-desc2">{{item.content}}</text>
				</view>
			</view>

			<!-- 了解更多 -->
			<view class="more">
				<text class="more-text">了解更多</text>
			</view>

		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				discoverList: [{
						title: '长桥卧波',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian1.png',
						content: '赏华夏桥梁盛景',
					},
					{
						title: '遇水迭桥',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian2.png',
						content: '赏华夏桥梁非遗营造技艺',
					},
					{
						title: '桥乡巡礼',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian3.png',
						content: '赏华夏桥乡独特韵味',
					},
					{
						title: '桥梁简史',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian4.png',
						content: '探寻华夏桥梁发展史',
					},
					{
						title: '古桥图鉴',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian5.png',
						content: '赏文物中的桥梁古迹',
					},
					{
						title: '景观打卡',
						backimg: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian6.png',
						content: '寻找最佳打卡视角',
					}
				]
			}
		},
		methods: {
			navigateToQiaoxiang() {
				uni.navigateTo({
					url: '/subPages/pages/qiaoxiang/qiaoxiang'
				})
			},
			goToSearch() {
				uni.navigateTo({
					url: '/pages/index/search'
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
		background-color: #f5f5f5;
		padding: 20rpx 0;
	}

	.search-box {
		display: flex;
		align-items: center;
		/* margin: 20rpx 30rpx; */
		padding: 15rpx 20rpx;
		background-color: #fff;
		width: 600rpx;
		border-radius: 10rpx;
		margin: 0 auto 20rpx;
		box-shadow: 0 2rpx 7rpx gray;


	}

	.search-box input {
		width: 100%;
		border: none;
		outline: none;
		background: transparent;
	}



	.card-list {
		padding: 0 30rpx 30rpx;
	}

	.card {
		margin-bottom: 20rpx;
		border-radius: 20rpx;
		overflow: hidden;
		background-color: #fff;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		height: 400rpx;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		position: relative;
	}

	.card-title-overlay {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-size: 48rpx;
		font-weight: bold;
		color: #fff;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
		z-index: 1;
	}

	.card-wide {
		margin-bottom: 30rpx;
		height: 300rpx;
	}

	.card-content {
		padding: 20rpx;
		background-color: rgba(96, 147, 116, 0.8);
		color: #fff;
		width: 100%;
	}

	.card-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		display: block;
		text-align: center;
	}

	.card-desc {
		font-size: 26rpx;
		opacity: 0.9;
		display: block;
		text-align: center;
		margin-right: 30rpx;
	}

	.card-desc2 {
		font-size: 24rpx;
		opacity: 0.9;
		display: block;
		text-align: center;
		margin-right: 30rpx;
	}

	.more {
		text-align: center;

	}

	.more-text {
		font-size: 28rpx;
		color: #609374;
		font-weight: bold;
	}
</style>