<template>
	<view class="search-page">
		<!-- 顶部搜索栏 -->
		<view class="search-header">
			<view class="back" @click="goBack">
				<text>←</text>
			</view>
			<view class="search-input-container">
				<uni-search-bar v-model="searchValue" radius="5" placeholder="搜索古桥、文化、历史..." clearButton="auto"
					cancelButton="none" @confirm="handleSearch" @focus="showHistory = true" />
			</view>
			<view class="cancel" @click="goBack">
				<text>取消</text>
			</view>
		</view>

		<!-- 搜索历史 -->
		<view v-if="showHistory && searchHistory.length > 0" class="search-history">
			<view class="history-header">
				<text>搜索历史</text>
				<view class="clear-history" @click="clearHistory">
					<text>清除</text>
				</view>
			</view>
			<view class="history-tags">
				<view v-for="(item, index) in searchHistory" :key="index" class="history-tag" @click="useHistory(item)">
					<text>{{ item }}</text>
				</view>
			</view>
		</view>

		<!-- 热门搜索 -->
		<view v-if="showHistory" class="hot-search">
			<view class="hot-header">
				<text>热门搜索</text>
			</view>
			<view class="hot-tags">
				<view v-for="(item, index) in hotSearch" :key="index" class="hot-tag" :class="{ 'top': index < 3 }"
					@click="useHotSearch(item)">
					<text v-if="index < 3" class="rank">{{ index + 1 }}</text>
					<text>{{ item }}</text>
				</view>
			</view>
		</view>

		<!-- 搜索结果 -->
		<view v-if="!showHistory && searchResults.length > 0" class="search-results">
			<view class="results-header">
				<text>搜索结果</text>
			</view>
			<view v-for="(result, index) in searchResults" :key="index" class="result-item" @click="goToDetail(result)">
				<view class="result-image">
					<image :src="result.image" mode="aspectFill"></image>
				</view>
				<view class="result-info">
					<text class="result-title">{{ result.title }}</text>
					<text class="result-desc">{{ result.desc }}</text>
				</view>
			</view>
		</view>

		<!-- 无结果提示 -->
		<view v-if="!showHistory && searchResults.length === 0 && searchValue" class="no-results">
			<text>未找到相关内容</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				searchValue: '',
				showHistory: true,
				searchHistory: [],
				searchResults: [],
				hotSearch: [
					'赵州桥',
					'卢沟桥',
					'洛阳桥',
					'广济桥',
					'古桥历史',
					'桥梁文化',
					'中国名桥',
					'桥的故事'
				],
				mockResults: [
					{
						id: 1,
						title: '赵州桥：世界上现存最古老的石拱桥',
						desc: '赵州桥又称安济桥，是中国河北省赵县境内一座跨洨河的石拱桥...',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner1.png'
					},
					{
						id: 2,
						title: '卢沟桥：见证历史的古桥',
						desc: '卢沟桥亦称芦沟桥，位于北京市丰台区永定河上，因横跨卢沟河而得名...',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner2.png'
					},
					{
						id: 3,
						title: '洛阳桥：海上第一桥',
						desc: '洛阳桥原名万安桥，是中国福建省泉州市境内连接台商投资区和洛江区的一座桥梁...',
						image: 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/index0banner3.png'
					}
				]
			}
		},
		mounted() {
			this.loadSearchHistory()
		},
		methods: {
			loadSearchHistory() {
				const history = uni.getStorageSync('searchHistory')
				if (history) {
					this.searchHistory = history
				}
			},
			saveSearchHistory(keyword) {
				if (!keyword.trim()) return
				const index = this.searchHistory.indexOf(keyword)
				if (index > -1) {
					this.searchHistory.splice(index, 1)
				}
				this.searchHistory.unshift(keyword)
				if (this.searchHistory.length > 10) {
					this.searchHistory = this.searchHistory.slice(0, 10)
				}
				uni.setStorageSync('searchHistory', this.searchHistory)
			},
			clearHistory() {
				uni.showModal({
					title: '清除历史记录',
					content: '确定要清除所有搜索历史吗？',
					success: (res) => {
						if (res.confirm) {
							this.searchHistory = []
							uni.removeStorageSync('searchHistory')
						}
					}
				})
			},
			useHistory(keyword) {
				this.searchValue = keyword
				this.handleSearch()
			},
			useHotSearch(keyword) {
				this.searchValue = keyword
				this.handleSearch()
			},
			handleSearch() {
				if (!this.searchValue.trim()) return
				this.saveSearchHistory(this.searchValue)
				this.showHistory = false
				this.searchResults = this.mockResults.filter(item =>
					item.title.includes(this.searchValue) ||
					item.desc.includes(this.searchValue)
				)
			},
			goToDetail(result) {
				uni.showToast({
					title: '查看 ' + result.title,
					icon: 'none'
				})
			},
			goBack() {
				uni.navigateBack()
			}
		}
	}
</script>

<style scoped>
	.search-page {
		min-height: 100vh;
		background-color: #f5f5f5;
	}

	.search-header {
		display: flex;
		align-items: center;
		padding: 80rpx 30rpx 30rpx 30rpx;
		background-color: #609374;
	}

	.back {
		width: 60rpx;
		color: #fff;
	}

	.back text {
		font-size: 32rpx;
		font-weight: bold;
	}

	.search-input-container {
		flex: 1;
		margin: 0 20rpx;
	}

	.cancel {
		width: 60rpx;
		color: #fff;
		font-size: 28rpx;
	}

	.search-history {
		background-color: #fff;
		padding: 20rpx 30rpx;
		margin-top: 20rpx;
	}

	.history-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.history-header text {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
	}

	.clear-history text {
		font-size: 24rpx;
		color: #999;
	}

	.history-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
	}

	.history-tag {
		background-color: #f0f0f0;
		padding: 15rpx 25rpx;
		border-radius: 20rpx;
		font-size: 24rpx;
		color: #666;
	}

	.hot-search {
		background-color: #fff;
		padding: 20rpx 30rpx;
		margin-top: 20rpx;
	}

	.hot-header {
		margin-bottom: 20rpx;
	}

	.hot-header text {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
	}

	.hot-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
	}

	.hot-tag {
		background-color: #f0f0f0;
		padding: 15rpx 25rpx;
		border-radius: 20rpx;
		font-size: 24rpx;
		color: #666;
		display: flex;
		align-items: center;
	}

	.hot-tag.top {
		background-color: #fff0f0;
		color: #ff4d4f;
	}

	.rank {
		margin-right: 8rpx;
		font-size: 20rpx;
		font-weight: bold;
	}

	.search-results {
		background-color: #fff;
		padding: 20rpx 30rpx;
		margin-top: 20rpx;
	}

	.results-header {
		margin-bottom: 20rpx;
	}

	.results-header text {
		font-size: 28rpx;
		font-weight: bold;
		color: #333;
	}

	.result-item {
		display: flex;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.result-image {
		width: 120rpx;
		height: 120rpx;
		margin-right: 20rpx;
	}

	.result-image image {
		width: 100%;
		height: 100%;
		border-radius: 10rpx;
	}

	.result-info {
		flex: 1;
	}

	.result-title {
		font-size: 26rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
		line-height: 36rpx;
	}

	.result-desc {
		font-size: 22rpx;
		color: #666;
		line-height: 32rpx;
	}

	.no-results {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
		font-size: 24rpx;
	}
</style>
