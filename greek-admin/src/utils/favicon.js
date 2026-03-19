import { ref,watch } from "vue";

// 封装修改浏览器小图标函数
export default function useFavicon(newIcon) {
    const favicon = ref(newIcon);

    const updateIcon = (icon) => {
        document.head.querySelectorAll(`link[rel*="icon"]`).forEach(el => el.href = `${icon}`);
    }

    const reset = () => favicon.value = './public/favicon.ico';

    watch(favicon, (i) => {
        updateIcon(i)
    })
    return { favicon, reset };
}