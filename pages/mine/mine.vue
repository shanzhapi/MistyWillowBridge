<template>
	<view class="container">
		<!-- 背景图片 -->
		<image class="background" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/background.jpg"
			mode="aspectFill"></image>

		<!-- 顶部个人信息区域 -->
		<view class="user-info" @click="handleUserInfoClick">
			<image class="avatar" :src="user ? user.avatar || 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/touxiang.jpg' : 'https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/touxiang.jpg'"
				mode="aspectFill"></image>
			<view class="user-details">
				<text class="username">{{ user ? user.username : '未登录' }}</text>
				<text class="edit-profile">{{ user ? '编辑个人资料' : '点击登录' }}</text>
			</view>
			<view class="sign-in">
				<image class="sign-in-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/qiandao.png"
					mode="aspectFit"></image>
				<text class="sign-in-text">签到</text>
			</view>
		</view>

		<!-- 勋章区域 -->
		<view class="badges">
			<view class="badcon">
				<image class="badge-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/xunzhang.png"
					mode="aspectFit"></image>
				<text class="badge-text">3枚勋章</text>
				<image class="badge-icon2" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinru.png"
					mode="aspectFit"></image>
			</view>
		</view>

		<!-- 统计数据区域 -->
		<view class="stats">
			<view class="stat-item">
				<text class="stat-number">{{ user ? publications : '--' }}</text>
				<text class="stat-label">发表</text>
			</view>
			<view class="stat-item">
				<text class="stat-number">{{ user ? followers : '--' }}</text>
				<text class="stat-label">粉丝</text>
			</view>
			<view class="stat-item">
				<text class="stat-number">{{ user ? following : '--' }}</text>
				<text class="stat-label">关注</text>
			</view>
			<view class="stat-item">
				<text class="stat-number">{{ user ? likes : '--' }}</text>
				<text class="stat-label">获赞</text>
			</view>
		</view>

		<!-- 会员计划区域 -->
		<view class="vip-section">
			<image class="vip-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/huiyuan.png"
				mode="aspectFit"></image>
			<view class="vip-info">
				<text class="vip-title">加入会员计划</text>
				<text class="vip-desc">立享免广告、去水印等12项特权</text>
			</view>
			<view class="vip-button">立即开通</view>
		</view>

		<!-- 功能按钮区域 -->
		<view class="action-buttons">
			<view class="action-button">
				<image class="action-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/xihuan.png"
					mode="aspectFit"></image>
				<text class="action-text">喜欢</text>
			</view>
			<view class="action-button">
				<image class="action-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/pinglun.png"
					mode="aspectFit"></image>
				<text class="action-text">评论</text>
			</view>
			<view class="action-button" @click="navigateToShoucang()">
				<image class="action-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/收藏1.png"
					mode="aspectFit"></image>
				<text class="action-text">收藏</text>
			</view>
			<view class="action-button">
				<image class="action-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/zuji.png"
					mode="aspectFit"></image>
				<text class="action-text">足迹</text>
			</view>
		</view>

		<!-- 功能列表区域 -->
		<view class="feature-list">
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/xingxuan.png"
					mode="aspectFit"></image>
				<text class="feature-text">星选笔记</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/zhuomian.png"
					mode="aspectFit"></image>
				<text class="feature-text">桌面小组件</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/shezhi.png"
					mode="aspectFit"></image>
				<text class="feature-text">显示设置</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/duihuan.png"
					mode="aspectFit"></image>
				<text class="feature-text">兑换码</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/haoping.png"
					mode="aspectFit"></image>
				<text class="feature-text">去给好评</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
			<view class="feature-item">
				<image class="feature-icon" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/bangzhu.png"
					mode="aspectFit"></image>
				<text class="feature-text">帮助反馈</text>
				<image class="imga" src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/jinqu.png" mode="">
				</image>
			</view>
		</view>

		<!-- 退出登录按钮 -->
		<view v-if="user" class="logout-section">
			<view class="logout-button" @click="handleLogout">
				<text>退出登录</text>
			</view>
		</view>


	</view>
</template>

<script>
	export default {
		data() {
			return {
				user: null,
				publications: 0,
				followers: 0,
				following: 0,
				likes: 0
			}
		},
		onShow() {
			// 页面显示时检查登录状态
			this.checkLoginStatus()
		},
		methods: {
			checkLoginStatus() {
				// 从本地存储获取用户信息
				const userInfo = uni.getStorageSync('user')
				const token = uni.getStorageSync('token')
				
				if (userInfo && token) {
					this.user = userInfo
					// 直接调用服务器接口获取完整数据
					this.getUserInfo()
				} else {
					this.user = null
					this.publications = 0
					this.followers = 0
					this.following = 0
					this.likes = 0
				}
			},
			getUserInfo() {
				const token = uni.getStorageSync('token')
				if (!token) {
					return
				}
				
				uni.showLoading({ title: '加载中...' })
				
				uni.request({
					url: 'http://localhost:8887/user/info',
					method: 'GET',
					header: {
						'Authorization': `Bearer ${token}`,
						'Content-Type': 'application/json'
					},
					timeout: 10000,
					success: (res) => {
						uni.hideLoading()
						
						if (res.data.code === 200) {
							const userData = res.data.data
							this.user = userData
							// 更新统计数据
							this.publications = userData.publications !== undefined ? userData.publications : 0
							this.followers = userData.followers !== undefined ? userData.followers : 0
							this.following = userData.following !== undefined ? userData.following : 0
							this.likes = userData.likes !== undefined ? userData.likes : 0
						} else {
							uni.showToast({
								title: res.data.message || '获取用户信息失败',
								icon: 'none'
							})
							this.handleTokenExpired()
						}
					},
					fail: (err) => {
						uni.hideLoading()
						console.error('网络请求失败:', err)
						// 网络请求失败时，使用登录时保存的用户数据
						this.loadUserDataFromStorage()
						uni.showToast({
							title: '网络连接失败',
							icon: 'none'
						})
					}
				})
			},
			loadUserDataFromStorage() {
				const user = uni.getStorageSync('user')
				if (user) {
					this.user = user
					this.publications = user.publications !== undefined ? user.publications : 0
					this.followers = user.followers !== undefined ? user.followers : 0
					this.following = user.following !== undefined ? user.following : 0
					this.likes = user.likes !== undefined ? user.likes : 0
				}
			},
			handleTokenExpired() {
				// 清除本地存储
				uni.removeStorageSync('token')
				uni.removeStorageSync('user')
				this.user = null
				this.publications = 0
				this.followers = 0
				this.following = 0
				this.likes = 0
				uni.showToast({
					title: '登录已过期，请重新登录',
					icon: 'none'
				})
			},
			handleUserInfoClick() {
				if (!this.user) {
					// 未登录，跳转到登录页面
					uni.navigateTo({
						url: '/pages/mine/login'
					})
				} else {
					// 已登录，可以跳转到个人资料编辑页面
					uni.showToast({
						title: '编辑个人资料功能开发中',
						icon: 'none'
					})
				}
			},
			navigateToShoucang() {
				uni.navigateTo({
					url: '/subPages/pages/shoucang/shoucang'
				})
			},
			handleLogout() {
				uni.showModal({
					title: '退出登录',
					content: '确定要退出登录吗？',
					success: (res) => {
						if (res.confirm) {
							// 清除本地存储的用户信息和token
							uni.removeStorageSync('token')
							uni.removeStorageSync('user')
							// 更新用户状态
							this.user = null
							// 显示退出成功提示
							uni.showToast({
								title: '已退出登录',
								icon: 'success'
							})
						}
					}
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
		overflow: hidden;
	}

	.background {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}

	.user-info {
		padding: 140rpx 30rpx 10rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.avatar {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		margin-right: 20rpx;
	}

	.user-details {
		flex: 1;
	}

	.username {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		display: block;
		margin-bottom: 10rpx;
	}

	.edit-profile {
		font-size: 24rpx;
		color: #666;
	}

	.sign-in {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.sign-in-icon {
		width: 50rpx;
		height: 50rpx;
		margin-bottom: 5rpx;
	}

	.sign-in-text {
		font-size: 20rpx;
		color: #666;
	}

	.badges {
		display: flex;
		align-items: center;
		padding: 0 30rpx 20rpx;
		justify-content: flex-end;
	}

	.badges .badcon {
		height: 55rpx;
		width: 180rpx;
		background-color: #FCF4EF;
		border: #BF9F7B solid 2rpx;
		border-radius: 50rpx;
		display: flex;
		align-items: center;
		justify-content: space-evenly;
	}

	.badge-icon {
		width: 30rpx;
		height: 30rpx;
		margin-right: 5rpx;
	}

	.badge-icon2 {
		width: 20rpx;
		height: 20rpx;
		/* margin-right: 5rpx; */
	}

	.badge-text {
		font-size: 24rpx;
		color: #709d80;
		margin-right: 10rpx;
	}

	.arrow {
		font-size: 24rpx;
		color: #999;
	}

	.stats {
		display: flex;
		justify-content: space-around;
		/* padding: 30rpx 0; */
		/* background-color: rgba(255, 255, 255, 0.9); */
		/* margin: 20rpx 30rpx; */
		border-radius: 20rpx;
		/* box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); */
	}

	.stat-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.stat-number {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 10rpx;
	}

	.stat-label {
		font-size: 24rpx;
		color: #666;
	}

	.vip-section {
		display: flex;
		align-items: center;
		padding: 30rpx;
		background-color: rgba(0, 0, 0, 0.8);
		margin: 30rpx;
		border-radius: 20rpx;
	}

	.vip-icon {
		width: 60rpx;
		height: 60rpx;
		margin-right: 20rpx;
	}

	.vip-info {
		flex: 1;
	}

	.vip-title {
		font-size: 30rpx;
		font-weight: bold;
		color: #E7D5BF;
		margin-bottom: 10rpx;
	}

	.vip-desc {
		font-size: 24rpx;
		color: #E7D5BF;
		display: block;
	}

	.vip-button {
		background-color: #E5BB71;
		color: #333;
		font-size: 28rpx;
		font-weight: bold;
		padding: 15rpx 30rpx;
		border-radius: 30rpx;
	}

	.action-buttons {
		display: flex;
		justify-content: space-around;
		padding: 30rpx 0;
		background-color: rgba(255, 255, 255, 0.8);
		margin: 0 30rpx;
		border-radius: 20rpx;
	}

	.action-button {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.action-icon {
		width: 60rpx;
		height: 60rpx;
		margin-bottom: 10rpx;
	}

	.action-text {
		font-size: 24rpx;
		color: #666;
	}

	.feature-list {
		background-color: rgba(255, 255, 255, 0.8);
		margin: 30rpx 30rpx -20rpx;
		border-radius: 20rpx;
		overflow: hidden;
	}

	.feature-item {
		display: flex;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.feature-list .imga {
		width: 15rpx;
		height: 15rpx;
	}

	.feature-item:last-child {
		border-bottom: none;
	}

	.feature-icon {
		width: 40rpx;
		height: 40rpx;
		margin-right: 20rpx;
	}

	.feature-text {
		flex: 1;
		font-size: 28rpx;
		color: #333;
	}

	.logout-section {
		padding: 40rpx 30rpx 60rpx;
	}

	.logout-button {
		background-color: rgba(255, 255, 255, 0.8);
		border: 1rpx solid #ff4d4f;
		color: #ff4d4f;
		font-size: 30rpx;
		text-align: center;
		padding: 25rpx;
		border-radius: 15rpx;
	}
</style>