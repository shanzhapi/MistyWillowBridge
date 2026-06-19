<template>
	<view class="ai-chat-page">
		<!-- 热门话题 -->
		<view class="hot-topics">
			<text class="topic-title">热门话题</text>
			<view class="topic-tags">
				<view class="topic-tag" @click="selectTopic('#我是家乡推荐官')">#我是家乡推荐官</view>
				<view class="topic-tag" @click="selectTopic('#最美古桥')">#最美古桥</view>
				<view class="topic-tag" @click="selectTopic('#中式美学')">#中式美学</view>
				<view class="topic-tag" @click="selectTopic('#旅途中的风景')">#旅途中的风景</view>
			</view>
		</view>

		<!-- 聊天记录 -->
		<scroll-view class="chat-box" scroll-y :scroll-top="scrollTop" scroll-with-animation>
			<view v-for="(item, index) in chatList" :key="index" class="msg-item" :class="item.role">
				<view class="avatar" v-if="item.role === 'assistant'">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/aichat.png" mode="aspectFill"></image>
				</view>
				<view class="msg-content">
					<text>{{ item.content }}</text>
				</view>
				<view class="avatar" v-if="item.role === 'user'">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/touxiang.jpg" mode="aspectFill"></image>
				</view>
			</view>
			<view v-if="loading" class="msg-item assistant">
				<view class="avatar">
					<image src="https://yanliuhuaqiao-images.oss-cn-qingdao.aliyuncs.com/aichat.png" mode="aspectFill"></image>
				</view>
				<view class="msg-content loading">AI正在思考中...</view>
			</view>
		</scroll-view>

		<!-- 输入框 -->
		<view class="input-area">
			<textarea v-model="userInput" placeholder="输入你的问题..." @confirm="sendMsg" :disabled="loading"></textarea>
			<button @click="sendMsg" :disabled="loading || !userInput?.trim()">发送</button>
		</view>
	</view>
</template>

<script>
	// 从配置文件读取 API Key（config.js 已加入 .gitignore，不会上传到 GitHub）
	const API_KEY = require('@/config.js').AI_API_KEY || 'YOUR_API_KEY_HERE'

	export default {
		data() {
			return {
				userInput: '',
				chatList: [],
				loading: false,
				scrollTop: 0
			}
		},
		methods: {
			goBack() {
				uni.navigateBack()
			},
			selectTopic(topic) {
				this.userInput = '关于' + topic + '，我想了解更多'
				this.sendMsg()
			},
			async sendMsg() {
				if (!this.userInput?.trim() || this.loading) return

				const question = this.userInput.trim()
				this.chatList.push({
					role: 'user',
					content: question
				})
				this.userInput = ''
				this.loading = true

				this.$nextTick(() => {
					this.scrollTop = 99999
				})

				try {
					const res = await uni.request({
						url: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
						method: 'POST',
						header: {
							'Content-Type': 'application/json',
							'Authorization': 'Bearer ' + API_KEY
						},
						data: {
							model: 'qwen-turbo',
							input: {
								messages: [{
									role: 'system',
									content: '你是一个文旅知识答疑助手，专注解答旅行、古建、传统文化，中国桥相关问题'
								}, {
									role: 'user',
									content: question
								}]
							}
						}
					})

					if (res.statusCode === 200 && res.data.output?.text) {
						this.chatList.push({
							role: 'assistant',
							content: res.data.output.text
						})
					} else {
						this.chatList.push({
							role: 'assistant',
							content: '抱歉，我暂时无法回答你的问题，请稍后再试。'
						})
					}
				} catch (err) {
					console.error(err)
					this.chatList.push({
						role: 'assistant',
						content: '网络异常，请检查网络后重试。'
					})
				} finally {
					this.loading = false
					this.$nextTick(() => {
						this.scrollTop = 99999
					})
				}
			}
		}
	}
</script>

<style scoped>
	.ai-chat-page {
		display: flex;
		flex-direction: column;
		height: 100vh;
		background-color: #f5f0e6;
	}

	.back-btn {
		color: #fff;
		font-size: 32rpx;
		font-weight: 500;
	}

	.hot-topics {
		padding: 30rpx 40rpx;
		background-color: #fff;
		border-bottom: 2rpx solid #e0e0e0;
		position: sticky;
		top: 10rpx;
		z-index: 90;
	}

	.topic-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333;
		margin-bottom: 24rpx;
		display: block;
	}

	.topic-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 20rpx;
	}

	.topic-tag {
		padding: 12rpx 24rpx;
		background-color: #f0f0f0;
		border-radius: 32rpx;
		font-size: 28rpx;
		color: #666;
		cursor: pointer;
		transition: all 0.2s;
	}

	.topic-tag:hover {
		background-color: #e0f2f1;
		color: #4caf50;
		transform: translateY(-4rpx);
	}

	.chat-box {
		flex: 1;
		overflow-y: auto;
		padding: 20rpx 0;
		padding-top: 20rpx;
	}

	.msg-item {
		margin-bottom: 40rpx;
		display: flex;
		align-items: flex-start;
	}

	.msg-item.user {
		flex-direction: row;
		justify-content: flex-end;
	}

	.msg-item.assistant {
		flex-direction: row;
		justify-content: flex-start;
	}

	.avatar {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		overflow: hidden;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
	}

	.msg-item.user .avatar {
		margin-left: 30rpx;
		margin-right: 30rpx;
	}

	.msg-item.assistant .avatar {
		margin-right: 30rpx;
		margin-left: 30rpx;
	}

	.msg-item.user .msg-content {
		margin-right: 0;
	}

	.msg-item.assistant .msg-content {
		margin-left: 0;
	}

	.avatar image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}

	.msg-content {
		max-width: 70%;
		padding: 24rpx 32rpx;
		border-radius: 32rpx;
		font-size: 30rpx;
		line-height: 1.6;
		box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.05);
	}

	.user .msg-content {
		background-color: #4caf50;
		color: #fff;
		border-bottom-right-radius: 8rpx;
	}

	.assistant .msg-content {
		background-color: #fff;
		color: #333;
		border-bottom-left-radius: 8rpx;
	}

	.loading {
		color: #999;
		font-style: italic;
	}

	.input-area {
		display: flex;
		align-items: center;
		padding: 20rpx 30rpx;
		padding-bottom: 40rpx;
		background-color: #fff;
		border-top: 2rpx solid #e0e0e0;
		position: sticky;
		bottom: 0;
		z-index: 100;
	}

	textarea {
		flex: 1;
		height: 72rpx;
		padding: 15rpx 24rpx;
		background-color: #f9f9f9;
		border-radius: 36rpx;
		border: 2rpx solid #e0e0e0;
		font-size: 28rpx;
		resize: none;
		font-family: inherit;
	}

	button {
		margin-left: 18rpx;
		padding: 15rpx 30rpx;
		background-color: #4caf50;
		color: #fff;
		border: none;
		border-radius: 36rpx;
		font-size: 28rpx;
		font-weight: 500;
		box-shadow: 0 4rpx 8rpx rgba(76, 175, 80, 0.2);
	}

	button:disabled {
		background-color: #c8e6c9;
		color: #fff;
		box-shadow: none;
	}
</style>
