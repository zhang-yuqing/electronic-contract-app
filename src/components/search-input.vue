<template>
	<view class="w-100vw h-64px box-border flex pl-20rpx pt-20rpx p-20rpx bg-#ffffff"
		style="border-top: 1px solid #eee">
		<wd-input v-model="modelValue" type="text"
			custom-class="flex-grow-1 h-86rpx pl-20rpx pr-20rpx box-border rounded-lg !bg-#f5f5f5"
			custom-input-class="!h-86rpx" placeholder="请输入..." use-prefix-slot clearable no-border :="$attrs">
			<template #prefix>
				<wd-icon name="search" class="text-#999" />
			</template>
		</wd-input>

		<wd-drop-menu v-if="options">
			<wd-drop-menu-item v-model="searchFields" :options="options" />
		</wd-drop-menu>
	</view>
</template>

<script setup lang="ts">
	import { defineEmits } from 'vue'

	const modelValue = defineModel<string>('modelValue', {
		default: '',
	})

	const searchFields = defineModel<string>('searchFields', {
		default: 'code',
	})

	type Props = {
		options ?: { label : string; value : string }[]
	}

	defineProps<Props>()
</script>

<style scoped>
	.search-input-container {
		width: 100vw;
		height: 64px;
		padding-top: 40px;
		padding-right: 40px;
		padding-left: 40px;
		background-color: #ffffff;
		border-top: 1px solid #eee;
	}
</style>