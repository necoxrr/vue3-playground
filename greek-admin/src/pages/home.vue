<template>
    <h1>首页</h1>
    <p>1.更换图标</p>
    <button @click="loading">更换图标</button>
    <p>2.代办事项</p>
    <Todolist />
    <p>3.课程评分</p>
    <Rate v-model="score" theme="blue">课程评分</Rate>
    <p>4.vuex数据</p>
    <Count></Count>

    <!-- <Rate :value="score" theme="blue" @update-rate="update"></Rate> -->
</template>
<script setup>
import Count from '@/components/count.vue';
import Todolist from '@/components/Todolist.vue';
import useFavicon from '@/utils/favicon';
import Rate from '@/components/Rate.vue';
import { ref } from 'vue'
let { favicon } = useFavicon();
let score = ref(3);

function loading() {
    favicon.value = '/greek.png'
}

</script>
<style scoped>

</style>