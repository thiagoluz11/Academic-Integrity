<script setup>
import { computed } from 'vue'
import { portrait, face as faces, names } from '../art'

const props = defineProps({
  who: { type: String, default: 'player' }, // player | miguel | helena | ia
  mood: { type: String, default: 'neutral' }, // neutral | happy
  face: { type: Boolean, default: false } // recorte só do rosto (avatar)
})
const src = computed(() => (props.face ? faces : portrait)[props.who]?.[props.mood] || portrait.player.neutral)
</script>

<template>
  <img class="portrait" :class="[`portrait-${who}`, { 'is-face': face }]" :src="src" :alt="`${names[who]?.name}, ilustração`" draggable="false" />
</template>
