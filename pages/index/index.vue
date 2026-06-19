<template>
	<view class="index">
		<view class="top">
			<view class="top-left"></view>
			<view class="top-middle">
				<view class="search-container" @click="goToSearch">
					<uni-search-bar class="uni-mt-10" radius="10" placeholder="搜索" clearButton="auto"
						cancelButton="none" @confirm="search" :value="searchValue" />
				</view>
			</view>
			<view class="top-right"></view>
		</view>
		<!-- 轮播图部分 -->
		<view class="banner1">
			<view class="uni-margin-wrap">
				<swiper class="swiper" circular :indicator-dots="indicatorDots" :autoplay="autoplay"
					:interval="interval" :duration="duration">
					<swiper-item v-for="(item,index) in background" :key="index">
						<image :src="item" mode="aspectFill" lazy-load></image>
					</swiper-item>
				</swiper>
			</view>
		</view>
		<!-- 功能区部分 -->
		<view class="ability">
			<view class="ability-container">
				<view class="ability-banner" v-for="(item,index) in ability" :key="index"
					@click="handleAbilityClick(index)">
					<image :src="item.image" mode=""></image>
					<view class="ability-text">{{item.name}}</view>
				</view>
			</view>
		</view>
		<!-- 精选笔记卡片部分 -->
		<view class="jingxuanbiji">
			<view class="jingxuanbiji-container">
				<view class="jingxuanbiji-text">
					精选笔记
				</view>
				<view class="jingxuanbiji-card" v-for="(item,index) in index0banner" :key="index">
					<!-- 精选笔记卡片图片区域 -->
					<view class="jingxuanbiji-card-left">
						<image :src="item.image" mode=""></image>
					</view>
					<!-- 精选笔记卡片文字区域 -->
					<view class="jingxuanbiji-card-right">
						<view class="jingxuanbiji-card-right-1">
							{{item.text1}}
						</view>
						<view class="jingxuanbiji-card-right-2">
							{{item.text2}}
						</view>
						<view class="jingxuanbiji-card-right-3">
							<image :src="item.user" mode=""></image>
							&nbsp;
							{{item.text3}}
						</view>
						<view class="jingxuanbiji-card-right-4">
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/dianzan.png" mode="">
							</image>{{item.data1}}
							&nbsp;
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pinglun.png" mode="">
							</image>{{item.data2}}
							&nbsp;
							<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shoucang.png" mode="">
							</image>{{item.data3}}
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
				searchValue: '',
				background: ['https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexbanner1.jpg',
					'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexbanner2.jpg',
					'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexbanner3.jpg'
				],
				indicatorDots: true,
				autoplay: true,
				interval: 2000,
				duration: 500,
				ability: [{
					name: '档案馆',
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexlogo1.png'
				}, {
					name: '影像馆',
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexlogo2.png'
				}, {
					name: '识别馆',
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexlogo3.png'
				}, {
					name: '诗词馆',
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexlogo4.png'
				}, {
					name: '丹青馆',
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexlogo5.png'
				}],
				index0banner: [{
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner1.png',
					text1: '一砖一瓦有历史，一桥一木有故事',
					text2: '#古桥 ·  2月7日',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser1.png',
					text3: '星星不说话',
					data1: '86',
					data2: '35',
					data3: '59'
				}, {
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner2.png',
					text1: '艺术图鉴|中国大运河与古桥梁',
					text2: '#历史作者征集令  ·  3月27日',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser2.png',
					text3: '行走日记',
					data1: '56',
					data2: '91',
					data3: '88'
				}, {
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner3.png',
					text1: '玉照碧水润春色，带腾银龙壮群山。',
					text2: '#中式美学  ·  4月7日',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser4.png',
					text3: '灵感库',
					data1: '86',
					data2: '35',
					data3: '59'
				}, {
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner4.png',
					text1: '老人与牛在古桥上的画面，仿佛是时间的定格',
					text2: '#我拍到的治愈画面  ·  4月6日',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser1.png',
					text3: '树荫下的春天',
					data1: '56',
					data2: '21',
					data3: '38'
				}, {
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner5.png',
					text1: '当潮水退至低点，我看见洛阳桥最本真的模样',
					text2: '#旅途中的美景  ·  6月6日',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser3.png',
					text3: '林深',
					data1: '65',
					data2: '24',
					data3: '75'
				}, {
					image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner6.png',
					text1: '中国有哪些著名的古桥，有着怎样的故事？',
					text2: '#最美古桥  ·  6小时前',
					user: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/indexuser4.png',
					text3: '春日来信',
					data1: '77',
					data2: '56',
					data3: '102'
				}]
			}
		},
		onLoad() {

		},
		methods: {
			handleAbilityClick(index) {
				switch (index) {
					case 0:
						uni.navigateTo({
							url: '/subPages/pages/danganguan/danganguan'
						})
						break
					case 1:
						uni.navigateTo({
							url: '/subPages/pages/yingxiangguan/yingxiangguan'
						})
						break
					case 2:
						uni.navigateTo({
							url: '/subPages/pages/shibieguan/shibieguan'
						})
						break
					case 3:
						uni.navigateTo({
							url: '/subPages/pages/shiciguan/shiciguan'
						})
						break
					case 4:
						uni.navigateTo({
							url: '/subPages/pages/danqingguan/danqingguan'
						})
						break
					default:
						uni.showToast({
							title: '敬请期待',
							icon: 'none'
						})
				}
			},
			search(res) {
				uni.showToast({
					title: '搜索：' + res.value,
					icon: 'none'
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

<style lang="scss" scoped>
	/* 顶部区域 */
	.top {
		width: 100%;
		height: 4rem;
		padding-top: 80rpx;
		background-color: #609374;
		display: flex;
		justify-content: space-evenly;
		align-items: center;
	}

	.top-left {
		width: 8.95%;
		height: 2rem;
		/* background-color: red; */
		background-image: url('https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/qiao1.png');
		background-size: 150% 150%;
		/* background-repeat: no-repeat; */
		background-position: center center;
		mix-blend-mode: screen;
	}

	.top-middle {
		width: 60%;
		height: 2rem;
		display: flex;
		align-items: center;
		justify-content: center;
		/* background-color: rgba(230, 237, 232, 1); */
		/* border-radius: 12px; */
	}

	.top-right {
		width: 8.95%;
		height: 2rem;
		/* background-color: red; */
		background-image: url('https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/qiao2.png');
		background-size: 20px 23px;
		background-repeat: no-repeat;
		background-position: center center;
	}

	/* 搜索栏 */
	.search-container {
		width: 100%;
		cursor: pointer;
	}

	.search-result {
		padding-top: 10px;
		padding-bottom: 20px;
		text-align: center;
	}

	.search-result-text {
		text-align: center;
		font-size: 14px;
		color: #666;
	}

	.example-body {
		/* #ifndef APP-NVUE */
		display: block;
		/* #endif */
		padding: 0px;
	}

	.uni-mt-10 {
		// margin-top: 10px;
	}

	/* 轮播图部分 */
	.banner1 {
		width: 100%;
		height: 268rpx;
		background-color: #fffefb;
	}

	.uni-margin-wrap {
		width: 690rpx;
		width: 100%;
	}

	.swiper {
		height: 300rpx;
	}

	.swiper-item {
		display: block;
		height: 300rpx;
		line-height: 300rpx;
		text-align: center;
	}

	.swiper-list {
		margin-top: 40rpx;
		margin-bottom: 0;
	}

	.uni-common-mt {
		margin-top: 60rpx;
		position: relative;
	}

	.info {
		position: absolute;
		right: 20rpx;
	}

	.uni-padding-wrap {
		width: 550rpx;
		padding: 0 100rpx;
	}

	.banner1 image {
		width: 100%;
		height: 98%;
		border-radius: 15px;
	}

	.test-title {
		font-size: 32rpx;
		font-weight: 700;
		line-height: 56rpx;
		padding: 20rpx 10rpx;
		color: #111111;
	}

	.swiper-container {
		padding-bottom: 64rpx;
	}

	/* 功能区部分 */
	.ability {
		width: 100%;
		height: 6rem;
		background-color: #fffefb;
	}

	.ability-container {
		width: 85%;
		height: 100%;
		background-color: #fffefb;
		margin: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.ability-banner {
		width: 20%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-end;
	}

	.ability image {
		width: 50px;
		height: 50px;
	}

	/*精选笔记部分*/
	.jingxuanbiji {
		width: 100%;
		height: 2500rpx;
		background-color: #fffefb;
		display: flex;
		justify-content: space-evenly;
	}

	.jingxuanbiji-container {
		width: 85%;
		height: 100%;
		background-color: #fefdfb;
	}

	.jingxuanbiji-text {
		width: 100%;
		height: 50.88rpx;
		// background-color: red;
		font-size: 35rpx;
		color: #666564;
		margin-top: 40rpx;
	}

	.jingxuanbiji-card {
		width: 100%;
		height: 294.74rpx;
		margin-top: 90rpx;
		border-radius: 38.6rpx;
		background: rgba(255, 255, 255, 1);
		box-shadow: 0rpx 0rpx 10.53rpx rgba(0, 0, 0, 0.16);
	}

	/*精选笔记左边图片区域*/
	.jingxuanbiji-card-left {
		width: 256.14rpx;
		height: 294.74rpx;
		background-color: #ffffff;
		position: relative;
		margin-left: 40rpx;
		float: left;
	}

	.jingxuanbiji-card-left image {
		width: 100%;
		height: 115%;
		top: -50rpx;
		left: 0;
		position: absolute;
	}

	.jingxuanbiji-card-right {
		width: 330rpx;
		height: 280rpx;
		// background-color: green;
		float: right;
	}

	.jingxuanbiji-card-right-1 {
		width: 329.82rpx;
		height: 89.47rpx;
		font-size: 31.58rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 44.21rpx;
		color: rgba(0, 0, 0, 1);
		text-align: left;
		vertical-align: top;
		margin-top: 25rpx;
		// background-color: red;
	}

	.jingxuanbiji-card-right-2 {
		width: 250rpx;
		height: 21.05rpx;
		font-size: 17.54rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 20.47rpx;
		color: rgba(153, 153, 153, 1);
		text-align: left;
		vertical-align: top;
		margin-left: 15rpx;
		margin-top: 10rpx;
	}

	.jingxuanbiji-card-right-3 {
		width: 160rpx;
		height: 35rpx;
		opacity: 1;
		font-size: 17.54rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 20.47rpx;
		color: rgba(153, 153, 153, 1);
		text-align: left;
		vertical-align: top;
		margin-top: 10rpx;
		display: flex;
		align-items: center;
		justify-content: flex-start;
	}

	.jingxuanbiji-card-right-3 image {
		width: 33.33rpx;
		height: 33.33rpx;
	}

	.jingxuanbiji-card-right-4 {
		width: 220rpx;
		height: 24.56rpx;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		font-size: 20rpx;
		font-weight: 400;
		letter-spacing: 0rpx;
		line-height: 20.47rpx;
		color: rgba(0, 0, 0, 1);
		text-align: left;
		vertical-align: top;
		margin-top: 40rpx;
	}

	.jingxuanbiji-card-right-4 image {
		width: 24.03rpx;
		height: 24.02rpx;
	}
</style>