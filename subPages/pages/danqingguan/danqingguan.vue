<template>
	<view class="danqingguan">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="goBack">
				<uni-icons type="left" size="24" color="#333"></uni-icons>
			</view>
			<view class="header-title">丹青馆</view>
			<view class="header-right" @click="showMenu">
				<uni-icons type="menu" size="24" color="#333"></uni-icons>
			</view>
		</view>

		<!-- 搜索栏 -->
		<view class="search-container">
			<uni-search-bar class="search-bar" radius="25" placeholder="请输入关键字搜索" clearButton="auto" cancelButton="none"
				@confirm="search" />
		</view>

		<!-- 丹青馆主体内容 -->
		<view class="danqingguan-container">
			<view class="danqingguan-footer">
				<view class="footer-content" v-for="(item,index) in footercontent" :key="index">
					<view class="footer-content-1">
						<image :src="item.image"></image>
					</view>
					<view class="footer-content-2">
						{{item.name}}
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
				searchValue: '',
				footercontent: [{
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danqingguan1.png',
					name:'推荐'
				},{
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danqingguan2.png',
					name:'名作'
				},{
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danqingguan3.png',
					name:'作家'
				},{
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danqingguan4.png',
					name:'流派'
				}]
			}
		},
		onLoad() {

		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				});
			},
			showMenu() {
				uni.showToast({
					title: '菜单功能开发中',
					icon: 'none'
				});
			},
			search(res) {
				this.searchValue = res.value;
				uni.showToast({
					title: '搜索：' + res.value,
					icon: 'none'
				});
			},
			handleAreaClick(area) {
				const areaMap = {
					tuijian: '推荐',
					mingzuo: '名作',
					zuojia: '作家',
					liupai: '流派'
				}
				uni.showToast({
					title: areaMap[area],
					icon: 'none'
				});
			}
		}
	}
</script>

<style scoped lang="scss">
	.danqingguan {
		width: 100%;
		background-color: #f5f1ed;
		display: flex;
		flex-direction: column;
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

	/* 搜索栏容器 */
	.search-container {
		width: 100%;
		padding: 15px 20px;
		background-color: #ffffff;
		box-sizing: border-box;

		.search-bar {
			width: 100%;
		}
	}

	/* 丹青馆主容器 */
	.danqingguan-container {
		width: 100%;
		height: 1320rpx;
		background-image: url('https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/danqingguan.png');
		background-size: 100% 100%;
		background-repeat: no-repeat;
		display: flex;

		.danqingguan-footer {
			width: 684.21rpx;
			height: 133.33rpx;
			opacity: 0.39;
			border-radius: 22.81rpx;
			background: rgba(0, 0, 0, 1);
			position: absolute;
			left: 35.09rpx;
			top: 1461.4rpx;
			display: flex;
			align-items: center;
			justify-content: space-around;
			
			
			.footer-content{
				width: 25%;
				height: 100%;
				// padding: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-around;
				flex-direction: column;
				
				.footer-content-1{
					width: 80rpx;
					height: 55rpx;
					// background-color: red;
					
					image{
						width: 100%;
						height: 100%;
					}
				}
				.footer-content-2{
					width: 49.12rpx;
					height: 35.09rpx;
					font-size: 24.56rpx;
					font-weight: 400;
					letter-spacing: 0rpx;
					line-height: 35.09rpx;
					color: rgba(234, 227, 214, 1);
					text-align: left;
					vertical-align: top;
				}
			}
		}
	}
</style>