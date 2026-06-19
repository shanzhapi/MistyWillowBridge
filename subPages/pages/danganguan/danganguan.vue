<template>
	<view class="danganguan">
		<!-- 顶部导航栏 -->
		<view class="danganguan-header">
			<view class="header-left" @click="goBack">
				<uni-icons type="left" size="24" color="#333"></uni-icons>
			</view>
			<view class="header-title">档案馆</view>
			<view class="header-right">
				<uni-icons type="search" size="24" color="#333" @click="goToSearch()"></uni-icons>
			</view>
		</view>

		<!-- 标签页 -->
		<scroll-view class="tabs-scroll" scroll-x>
			<view class="tabs">
				<view v-for="(tab, index) in tabs" :key="index" class="tab-item"
					:class="{ active: currentTabIndex === index }" @click="switchTab(index)">
					{{ tab }}
				</view>
			</view>
		</scroll-view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y>
			<view class="content">
				<view v-for="(item, index) in bridgeList" :key="index" class="bridge-card" @click="handleBridgeClick(item.name)">
					<view class="bridge-image">
						<image :src="item.image" mode="aspectFill"></image>
						<view class="bridge-label">{{ item.label }}</view>
					</view>
					<view class="bridge-info">
						<view class="bridge-name">{{ item.name }}</view>
						<view class="bridge-description">{{ item.description }}</view>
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
				currentTabIndex: 0,
				tabs: ['四大古桥', '隋唐', '宋辽金元', '明朝', '清朝', '民国初年'],
				// 不同时期的桥梁数据
				bridgeData: {
					0: [ // 四大古桥
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan1.png',
							label: '赵州桥',
							name: '赵州桥',
							description: '中国现存最古老的石拱桥'
						},
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan2.png',
							label: '卢沟桥',
							name: '卢沟桥',
							description: '保存完好的石拱桥代表'
						},
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan3.png',
							label: '广济桥',
							name: '广济桥',
							description: '传统木质廊桥工艺典范'
						},
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan4.png',
							label: '洛阳桥',
							name: '洛阳桥',
							description: '海上桥梁工程的杰作'
						}
					],
					1: [ // 隋唐
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan1.png',
							label: '赵州桥',
							name: '赵州桥',
							description: '隋代石拱桥代表'
						}
					],
					2: [ // 宋辽金元
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan2.png',
							label: '卢沟桥',
							name: '卢沟桥',
							description: '宋代石拱桥工艺'
						},
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan3.png',
							label: '广济桥',
							name: '广济桥',
							description: '宋代廊桥建筑'
						}
					],
					3: [ // 明朝
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan4.png',
							label: '洛阳桥',
							name: '洛阳桥',
							description: '明代桥梁工程'
						}
					],
					4: [ // 清朝
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan1.png',
							label: '赵州桥',
							name: '赵州桥',
							description: '清代古桥保护'
						}
					],
					5: [ // 民国初年
						{
							image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danganguan2.png',
							label: '卢沟桥',
							name: '卢沟桥',
							description: '民国时期桥梁'
						}
					]
				}
			}
		},
		computed: {
			bridgeList() {
				return this.bridgeData[this.currentTabIndex] || [];
			}
		},
		methods: {
			switchTab(index) {
				this.currentTabIndex = index;
			},
			goBack() {
				uni.navigateBack({
					delta: 1
				});
			},
			handleBridgeClick(bridgeName) {
				uni.navigateTo({
					url: `/subPages/pages/zhaozhouqiao/zhaozhouqiao?bridge=${encodeURIComponent(bridgeName)}`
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
	.danganguan {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f5f5;
	}

	.danganguan-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 55px 20px 35rpx 20px;
		background-color: #ffffff;
		border-bottom: 1px solid #e0e0e0;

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

	.tabs-scroll {
		width: 100%;
		height: 50px;
		background-color: #ffffff;
		border-bottom: 1px solid #e0e0e0;

		.tabs {
			display: flex;
			padding: 0 10px;
			height: 100%;

			.tab-item {
				padding: 0 15px;
				height: 100%;
				display: flex;
				align-items: center;
				font-size: 14px;
				color: #666;
				white-space: nowrap;
				border-bottom: 3px solid transparent;
				transition: all 0.3s ease;

				&.active {
					color: #609374;
					border-bottom-color: #609374;
				}
			}
		}
	}

	.content-scroll {
		flex: 1;
		overflow-y: auto;

		.content {
			padding: 15px;

			.bridge-card {
				background-color: #ffffff;
				border-radius: 8px;
				margin-bottom: 15px;
				overflow: hidden;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
				transition: all 0.3s ease;

				&:active {
					transform: scale(0.98);
					box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
				}

				.bridge-image {
					position: relative;
					width: 100%;
					height: 200px;
					overflow: hidden;

					image {
						width: 100%;
						height: 100%;
						display: block;
					}

					.bridge-label {
						position: absolute;
						right: 12px;
						top: 12px;
						background-color: rgba(96, 147, 116, 0.9);
						color: #ffffff;
						padding: 6px 12px;
						border-radius: 4px;
						font-size: 12px;
						font-weight: bold;
					}
				}

				.bridge-info {
					padding: 15px;

					.bridge-name {
						font-size: 16px;
						font-weight: bold;
						color: #333;
						margin-bottom: 8px;
					}

					.bridge-description {
						font-size: 14px;
						color: #666;
						line-height: 1.5;
					}
				}
			}
		}
	}
</style>
