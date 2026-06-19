<template>
	<view class="shiciguan">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="goBack">
				<uni-icons type="left" size="24" color="#333"></uni-icons>
			</view>
			<view class="header-title">诗词馆</view>
			<view class="header-right">
				<uni-icons type="search" size="24" color="#333" @click="goToSearch()"></uni-icons>
			</view>
		</view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y>
			<!-- 顶部大图 -->
			<view class="banner-section">
				<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan1.png" mode="aspectFill"></image>
				<view class="banner-overlay">
					<view class="banner-title">诗词里描写古桥的诗句有多美？</view>
				</view>
			</view>

			<!-- 诗词列表 -->
			<view class="poem-list">
				<view class="poem-item" v-for="(item, index) in poems" :key="index">
					<view class="poem-image">
						<image :src="item.image" mode="aspectFill"></image>
					</view>
					<view class="poem-content">
						<view class="poem-text">{{ item.text }}</view>
						<view class="poem-author">{{ item.author }}</view>
						<view class="poem-source">{{ item.source }}</view>
					</view>
					<view class="poem-arrow">
						<uni-icons type="right" size="20" color="#999"></uni-icons>
					</view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				poems: [
					{
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan2.png',
						text: '二十四桥明月夜，玉人何处教吹箫？',
						author: '杜牧《寄扬州韩绰判官》',
						source: '唐'
					},
					{
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan3.png',
						text: '朱雀桥边野花，乌衣巷口夕阳斜。',
						author: '刘禹锡《乌衣巷》',
						source: '唐'
					},
					{
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan4.png',
						text: '两水夹明镜，双桥垂彩虹。',
						author: '李白《金陵》',
						source: '唐'
					},
					{
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan5.png',
						text: '何堪好风景，独上浮阳桥。',
						author: '李益《上浮阳桥》',
						source: '唐'
					},
					{
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shiciguan6.png',
						text: '鹳雀千年树，虹飞百尺桥。',
						author: '能子《香日香华笑》',
						source: '宋'
					}
				]
			}
		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				});
			},
			goToSearch() {
				uni.navigateTo({
					url: '/pages/index/search'
				})
			}
		},
		onLoad() {
			uni.setNavigationBarTitle({
				title: '诗词馆'
			});
		}
	}
</script>

<style scoped lang="scss">
	.shiciguan {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f5f5;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 45px 20px 15px 20px;
		background-color: #ffffff;
		border-bottom: 1px solid #e0e0e0;
		z-index: 10;

		.header-left,
		.header-right {
			width: 30px;
			height: 30px;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.header-title {
			font-size: 18px;
			font-weight: bold;
			color: #333;
			flex: 1;
			text-align: center;
		}
	}

	.content-scroll {
		flex: 1;
		overflow-y: auto;
	}

	.banner-section {
		position: relative;
		width: 100%;
		height: 220px;
		background-color: #f0f0f0;
		overflow: hidden;

		image {
			width: 100%;
			height: 100%;
			display: block;
		}

		.banner-overlay {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
			background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
			padding: 30px 20px 20px;
			color: #ffffff;

			.banner-title {
				font-size: 18px;
				font-weight: bold;
				color: #d4a574;
				line-height: 1.6;
			}
		}
	}

	.poem-list {
		background-color: #ffffff;
		margin-top: 10px;

		.poem-item {
			display: flex;
			align-items: flex-start;
			padding: 20px 15px;
			border-bottom: 1px solid #e8e8e8;
			transition: background-color 0.2s ease;

			&:active {
				background-color: #f9f9f9;
			}

			.poem-image {
				width: 100px;
				height: 80px;
				border-radius: 8px;
				overflow: hidden;
				margin-right: 15px;
				flex-shrink: 0;
				background-color: #f0f0f0;

				image {
					width: 100%;
					height: 100%;
					display: block;
					object-fit: cover;
				}
			}

			.poem-content {
				flex: 1;
				display: flex;
				flex-direction: column;

				.poem-text {
					font-size: 15px;
					color: #333;
					font-weight: 500;
					line-height: 1.6;
					margin-bottom: 8px;
				}

				.poem-author {
					font-size: 13px;
					color: #999;
					margin-bottom: 4px;
				}

				.poem-source {
					font-size: 12px;
					color: #ccc;
				}
			}

			.poem-arrow {
				margin-left: 10px;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	}
</style>
