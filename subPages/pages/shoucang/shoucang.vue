<template>
	<view class="shoucang-page">
		<!-- 收藏列表 -->
		<view class="collection-list">
			<!-- 收藏卡片1 -->
			<view class="collection-card">
				<view class="card-image">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping3.jpg" mode="aspectFill"></image>
				</view>
				<view class="card-content">
					<text class="card-title">阳朔不止富里桥，还有浪漫小众的古桥"诗桥"</text>
					<view class="card-footer">
						<view class="author">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian3.png" mode="aspectFill"></image>
							<text>春和景明</text>
						</view>
						<view class="likes">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
							<text>41</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 收藏卡片2 -->
			<view class="collection-card">
				<view class="card-image">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping6.jpg" mode="aspectFill"></image>
				</view>
				<view class="card-content">
					<text class="card-title">东方美学 | 人间忽晚，山河已秋</text>
					<view class="card-footer">
						<view class="author">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/ping1.jpg" mode="aspectFill"></image>
							<text>欢喜</text>
						</view>
						<view class="likes">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
							<text>81</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 收藏卡片3 -->
			<view class="collection-card">
				<view class="card-image">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pintu.png" mode="aspectFill"></image>
				</view>
				<view class="card-content">
					<text class="card-title">想要一条全是桥的评论区</text>
					<view class="card-footer">
						<view class="author">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/deqing2.jpg" mode="aspectFill"></image>
							<text>清风</text>
						</view>
						<view class="likes">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
							<text>155</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 收藏卡片4 -->
			<view class="collection-card">
				<view class="card-image">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/deqing3.jpg" mode="aspectFill"></image>
				</view>
				<view class="card-content">
					<text class="card-title">江南古镇：小桥流水人家，风景如诗如画！！</text>
					<view class="card-footer">
						<view class="author">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/faxian2.png" mode="aspectFill"></image>
							<text>清梦</text>
						</view>
						<view class="likes">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="aspectFit"></image>
							<text>225</text>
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

			}
		},
		methods: {
			goBack() {
				uni.navigateBack()
			}
		}
	}
</script>

<style scoped>
	.shoucang-page {
		min-height: 100vh;
		background-color: #f5f9f6;
		padding-bottom: 40rpx;
	}



	.collection-list {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24rpx;
		padding: 24rpx;
	}

	.collection-card {
		background-color: #fff;
		border-radius: 16rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
		transition: all 0.2s;
	}

	.card-image {
		width: 100%;
		height: 350rpx;
		overflow: hidden;
	}

	.card-content {
		padding: 24rpx 20rpx 20rpx;
		min-height: 160rpx;
	}

	.card-title {
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
		margin-bottom: 20rpx;
		line-height: 40rpx;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		min-height: 80rpx;
	}

	.card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 24rpx;
		color: #999;
	}

	.author {
		display: flex;
		align-items: center;
		gap: 8rpx;
	}

	.author image {
		width: 36rpx;
		height: 36rpx;
		border-radius: 50%;
	}

	.likes {
		display: flex;
		align-items: center;
		gap: 4rpx;
	}

	.likes image {
		width: 24rpx;
		height: 24rpx;
	}
</style>