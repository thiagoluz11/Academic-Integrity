<script setup>
import {computed,ref,watch} from 'vue'
const props=defineProps({file:String,title:String})
const failed=ref(false)
const url=computed(()=>props.file?import.meta.env.BASE_URL+'scenes/'+props.file:'')
watch(url,()=>failed.value=false)
</script>
<template><figure class="scene-art"><img v-if="url&&!failed" :key="url" :src="url" :alt="title" @error="failed=true"/><div v-else class="art-empty"><span class="art-symbol">◇</span><strong>Ilustração da cena</strong><small>{{file || 'Imagem por definir'}}</small></div></figure></template>
