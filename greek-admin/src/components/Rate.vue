<template>
    <div :style="fontstyle">
        <slot></slot>
        <div class="rate" @mouseout="mouseOut">
            <span @mouseover="mouseOver(num)" v-for="num in 5" :key="num">☆</span>
            <span class="hollow" :style="fontwidth">
                <span @click="onRate(num)" @mouseover="mouseOver(num)" v-for="num in 5" :key="num">★</span>
            </span>
        </div>
    </div>
</template>
<script setup>
import { computed, defineProps,ref } from 'vue';

let props = defineProps({
    modelValue: Number,
    theme: { type: String, default: 'orange' }
})

let emits=defineEmits('update:modelValue')

function onRate(num){
    emits('update:modelValue',num);
}
// console.log(props);
// 根据所给定的值来显示星星的数量
// let rate = computed(() => "★★★★★☆☆☆☆☆".slice(5 - props.value, 10 - props.value))

const themeObj = { 'black': '#00', 'white': '#fff', 'red': '#f5222d', 'orange': '#fa541c', 'yellow': '#fadb14', 'green': '#73d13d', 'blue': '#40a9ff', }

const fontstyle = computed(() => { return `color:${themeObj[props.theme]};` })
// 根据宽度来显示星星
let width=ref(props.modelValue);
function mouseOver(i){
    width.value=i;
}

function mouseOut(){
    width.value=props.modelValue;
}

const fontwidth=computed(()=>`width:${width.value}em;`)
</script>
<style scoped>
.rate{
  position:relative;
  display: inline-block;
}
.rate > span.hollow {
    position: absolute;
    display: inline-block;
    top: 0;
    left: 0;
    width: 0;
    /* 由于实心的星星是在空心的星星上面，所以将真实数量的星星覆盖，所以用overflow来将多余真实评级的星星的占比给裁剪掉*/
    overflow: hidden;

}
</style>