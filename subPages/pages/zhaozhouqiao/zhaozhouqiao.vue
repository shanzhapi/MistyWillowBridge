<template>
	<view class="bridge-detail">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="goBack">
				<uni-icons type="left" size="24" color="#ffffff"></uni-icons>
			</view>
			<view class="header-title">{{ currentBridge.name }}</view>
			<view class="header-right">
				<uni-icons type="redo" size="24" color="#ffffff"></uni-icons>
			</view>
		</view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y>
			<!-- 图片轮播 -->
			<view class="carousel-container">
				<swiper class="carousel" :indicator-dots="true" :autoplay="false">
					<swiper-item v-for="(img, index) in currentBridge.images" :key="index">
						<image :src="img" mode="aspectFill"></image>
					</swiper-item>
				</swiper>
				<view class="carousel-indicator">1/{{ currentBridge.images.length }}</view>
			</view>

			<!-- 标题和基本信息 -->
			<view class="info-section">
				<view class="bridge-title">{{ currentBridge.name }}</view>

				<!-- 地点信息 -->
				<view class="info-item">
					<view class="info-icon">
						<uni-icons type="location" size="18" color="#666"></uni-icons>
					</view>
					<view class="info-text">
						<view class="info-label">地点</view>
						<view class="info-value">{{ currentBridge.location }}</view>
					</view>
				</view>

				<!-- 距离信息 -->
				<view class="info-item">
					<view class="info-icon">
						<uni-icons type="navigate" size="18" color="#666"></uni-icons>
					</view>
					<view class="info-text">
						<view class="info-value">{{ currentBridge.distance }}</view>
					</view>
				</view>
			</view>

			<!-- 详细描述 -->
			<view class="description-section">
				<view class="section-title">简介</view>
				<view class="description-text">
					{{ currentBridge.description }}
				</view>
			</view>

			<!-- 全景浏览 -->
			<view class="panorama-section">
				<view class="section-title">全景浏览</view>
				<view class="panorama-image">
					<image :src="currentBridge.panorama" mode="aspectFill"></image>
				</view>
			</view>

			<!-- 展开按钮 -->
			<view class="expand-button">
				<view class="expand-text">展开</view>
				<uni-icons type="down" size="20" color="#666"></uni-icons>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bridgeName: '',
				// 所有桥梁的数据
				bridgeData: {
					'赵州桥': {
						name: '赵州桥',
						images: [
							'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/zhaozhouqiao1.png'
						],
						location: '河北省 石家庄市 赵县',
						distance: '距离138 km',
						description: '赵州桥，又称安济桥，是一座位于河北省石家庄市赵县城南洨河之上的石拱桥，建于隋代大业年间，为著名匠师李春建造。该桥长64.40米，跨径37.02米，是当今世界上跨径最大建造最早的单孔坦弧启拱桥。',
						panorama: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/zhaozhouqiao2.png'
					},
					'卢沟桥': {
						name: '卢沟桥',
						images: [
							'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan-lugouqiao1.jpg'
						],
						location: '北京市 丰台区',
						distance: '距离95 km',
						description: '卢沟桥亦称芦沟桥，位于北京市丰台区永定河上，是北京市现存古老的石造联拱桥。始建于金大定二十九年，全长266.5米，宽7.5米，有11个桥孔，是华北地区现存最古老的石拱桥之一。',
						panorama: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan-lugouqiao.jpg'
					},
					'广济桥': {
						name: '广济桥',
						images: [
							'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan3.png'
						],
						location: '广东省 潮州市',
						distance: '距离1860 km',
						description: '广济桥，俗称湘子桥，位于广东省潮州市古城东门外，横跨韩江，联结东西两岸。始建于南宋乾道七年，是中国四大古桥之一，也是世界上最早的启闭式桥梁。',
						panorama: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan3.png'
					},
					'洛阳桥': {
						name: '洛阳桥',
						images: [
							'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan4.png'
						],
						location: '福建省 泉州市',
						distance: '距离1780 km',
						description: '洛阳桥，原名万安桥，位于福建省泉州市东郊的洛阳江上，是中国现存最早的跨海梁式大石桥，始建于北宋皇祐五年。该桥全长834米，宽7米，是古代桥梁建筑的杰作。',
						panorama: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan4.png'
					},
					'占沟桥': {
						name: '卢沟桥',
						images: [
							'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan2.png'
						],
						location: '北京市 丰台区',
						distance: '距离95 km',
						description: '卢沟桥亦称芦沟桥，位于北京市丰台区永定河上，是北京市现存古老的石造联拱桥。始建于金大定二十九年，全长266.5米，宽7.5米，有11个桥孔。',
						panorama: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan2.png'
					}
				}
			}
		},
		computed: {
			currentBridge() {
				return this.bridgeData[this.bridgeName] || this.bridgeData['赵州桥'];
			}
		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				});
			}
		},
		onLoad(options) {
			if (options && options.bridge) {
				this.bridgeName = decodeURIComponent(options.bridge);
			} else {
				this.bridgeName = '赵州桥';
			}
			uni.setNavigationBarTitle({
				title: this.currentBridge.name
			});
		}
	}
</script>

<style scoped lang="scss">
	.bridge-detail {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f5f5;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 15px 20px;
		background-color: #609374;
		height: 50px;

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
			color: #ffffff;
			flex: 1;
			text-align: center;
		}
	}

	.content-scroll {
		flex: 1;
		overflow-y: auto;
	}

	.carousel-container {
		position: relative;
		width: 100%;
		height: 300px;
		background-color: #ffffff;

		.carousel {
			width: 100%;
			height: 100%;
		}

		image {
			width: 100%;
			height: 100%;
			display: block;
		}

		.carousel-indicator {
			position: absolute;
			right: 15px;
			bottom: 15px;
			background-color: rgba(0, 0, 0, 0.5);
			color: #ffffff;
			padding: 6px 12px;
			border-radius: 4px;
			font-size: 12px;
		}
	}

	.info-section {
		background-color: #ffffff;
		padding: 20px 15px;
		margin-bottom: 10px;

		.bridge-title {
			font-size: 24px;
			font-weight: bold;
			color: #333;
			margin-bottom: 20px;
		}

		.info-item {
			display: flex;
			align-items: flex-start;
			margin-bottom: 15px;

			.info-icon {
				margin-right: 15px;
				margin-top: 2px;
			}

			.info-text {
				flex: 1;

				.info-label {
					font-size: 12px;
					color: #999;
					margin-bottom: 4px;
				}

				.info-value {
					font-size: 14px;
					color: #333;
					line-height: 1.5;
				}
			}
		}
	}

	.description-section {
		background-color: #ffffff;
		padding: 20px 15px;
		margin-bottom: 10px;

		.section-title {
			font-size: 16px;
			font-weight: bold;
			color: #333;
			margin-bottom: 15px;
		}

		.description-text {
			font-size: 14px;
			color: #666;
			line-height: 1.8;
			text-align: justify;
		}
	}

	.panorama-section {
		background-color: #ffffff;
		padding: 20px 15px;
		margin-bottom: 10px;

		.section-title {
			font-size: 16px;
			font-weight: bold;
			color: #333;
			margin-bottom: 15px;
		}

		.panorama-image {
			width: 100%;
			height: 250px;
			border-radius: 8px;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}

	.expand-button {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 30px 15px;
		background-color: #ffffff;
		margin-bottom: 20px;

		.expand-text {
			font-size: 14px;
			color: #666;
			margin-bottom: 8px;
		}
	}
</style>
