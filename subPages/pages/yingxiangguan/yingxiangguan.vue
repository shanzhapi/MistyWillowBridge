<template>
	<view class="yingxiangguan">
		<!-- 顶部导航栏 -->
		<view class="yingxiangguan-header">
			<view class="header-left" @click="goBack">
				<uni-icons type="left" size="24" color="#333"></uni-icons>
			</view>
			<view class="header-title">影像馆</view>
			<view class="header-right">
				<uni-icons type="search" size="24" color="#333" @click="goToSearch()"></uni-icons>
			</view>
		</view>

		<!-- 轮播图 -->
		<view class="banner-section">
			<swiper class="banner-swiper" circular :indicator-dots="true" :autoplay="true"
				:interval="3000" :duration="500">
				<swiper-item>
					<view class="banner-item">
						<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan1.png" mode="aspectFill"></image>
						<view class="banner-text">
							<view class="banner-title">百座桥</view>
							<view class="banner-desc">一个人、百座桥，祖国大江南北的...</view>
						</view>
					</view>
				</swiper-item>
			</swiper>
		</view>

		<!-- 功能分类 -->
		<view class="category-section">
			<view class="category-item" v-for="(item, index) in categories" :key="index" @click="filterByCategory(index)">
				<view class="category-icon" :style="{ backgroundColor: item.color }" >
					<!-- <uni-icons :type="item.icon" size="32" color="#ffffff"></uni-icons> -->
					<image :src="item.image" mode=""></image>
				</view>
				<view class="category-name">{{ item.name }}</view>
			</view>
		</view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y>
			<view class="content-grid">
				<view class="grid-item" v-for="(item, index) in contentGrid" :key="index">
					<view class="item-image">
						<image :src="item.image" mode="aspectFill"></image>
					</view>
					<view class="item-info">
						<view class="item-title">{{ item.title }}</view>
						<view class="item-desc">{{ item.desc }}</view>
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
				currentCategory: -1,
				categories: [
					{ name: '找纪录片', icon: 'folder', color: '#8FBC8F',image:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguanicon1.png' },
					{ name: '热播榜', icon: 'fire', color: '#D4A574' ,image:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguanicon2.png'},
					{ name: '高分必刷', icon: 'star', color: '#F0D896' ,image:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguanicon3.png'},
					{ name: '冷门宝藏', icon: 'circle', color: '#7FA99E' ,image:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguanicon4.png'},
					{ name: '幕后故事', icon: 'videocam', color: '#C4B5A0' ,image:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguanicon5.png'}
				],
				contentGrid: [
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan7.png', 
					title: '一个人·百座桥', 
					desc: '纪录片榜Top10',
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan2.png'},
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan8.png', 
					title: '天下赵州', 
					desc: '赵州桥的古今',
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan3.png'},
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan9.png', 
					title: '万桥飞架', 
					desc: '以时间为轴，以...',
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan4.png'},
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan10.png', 
					title: '何以中国', 
					desc: '追溯中华文明的...' ,
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan5.png'},
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan11.png', 
					title: '大运河之歌', 
					desc: '走进历史遗迹...' ,
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan6.png'},
					{ image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan12.png', 
					title: '了不起的工程·中国桥', 
					desc: '纪录片榜Top10' ,
					icon:'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/yingxiangguan7.png'}
				],
			}
		},
		methods: {
			filterByCategory(index) {
				this.currentCategory = index === this.currentCategory ? -1 : index;
				// 可以根据分类筛选内容
			},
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
		}
	}
</script>

<style scoped lang="scss">
	.yingxiangguan {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f5f5;
	}

	.yingxiangguan-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 50px 20px 15px 20px;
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

	.banner-section {
		width: 100%;
		height: 250px;
		background-color: #ffffff;

		.banner-swiper {
			height: 100%;

			.banner-item {
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;

				image {
					width: 100%;
					height: 100%;
					display: block;
				}

				.banner-text {
					position: absolute;
					bottom: 0;
					left: 0;
					right: 0;
					background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
					padding: 20px;
					color: #ffffff;

					.banner-title {
						font-size: 18px;
						font-weight: bold;
						margin-bottom: 5px;
					}

					.banner-desc {
						font-size: 12px;
						opacity: 0.9;
					}
				}
			}
		}
	}

	.category-section {
		display: flex;
		justify-content: space-around;
		align-items: center;
		background-color: #ffffff;
		padding: 20px 10px;
		border-bottom: 1px solid #e0e0e0;

		.category-item {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 8px;
			cursor: pointer;
			transition: transform 0.2s ease;

			&:active {
				transform: scale(0.95);
			}

			.category-icon {
				width: 60px;
				height: 60px;
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
				
				image{
					width: 80%;
					height: 80%;
				}
			}

			.category-name {
				font-size: 12px;
				color: #333;
				text-align: center;
				max-width: 70px;
			}
		}
	}

	.content-scroll {
		flex: 1;
		overflow-y: auto;

		.categories-cards {
			padding: 15px;

			.category-card {
				width: 100%;
				height: 200px;
				border-radius: 12px;
				overflow: hidden;
				margin-bottom: 15px;
				box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
				transition: box-shadow 0.3s ease;

				&:active {
					box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
				}

				image {
					width: 100%;
					height: 100%;
					display: block;
					object-fit: cover;
				}
			}
		}

		.content-grid {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 15px;
			padding: 15px;

			.grid-item {
				background-color: #ffffff;
				border-radius: 8px;
				overflow: hidden;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
				transition: box-shadow 0.3s ease;

				&:active {
					box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
				}

				.item-image {
					width: 100%;
					height: 120px;
					overflow: hidden;
					background-color: #f0f0f0;

					image {
						width: 100%;
						height: 100%;
					}
				}

				.item-info {
					padding: 10px;

					.item-title {
						font-size: 13px;
						font-weight: bold;
						color: #333;
						margin-bottom: 5px;
						white-space: nowrap;
						overflow: hidden;
						text-overflow: ellipsis;
					}

					.item-desc {
						font-size: 11px;
						color: #999;
						white-space: nowrap;
						overflow: hidden;
						text-overflow: ellipsis;
					}
				}
			}
		}
	}
</style>
