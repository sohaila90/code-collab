<script setup lang="ts">
import { ref, computed, watch } from "vue";
import EditorToolbar from "./EditorToolbar.vue";

// FJERN USERNAME
defineProps<{ appName: string }>();

const text = ref(localStorage.getItem("utkast") ?? "");
watch(text, (ny) => {
  localStorage.setItem("utkast", ny);
});
const charCount = computed(() => text.value.length);
</script>

<template>
  <section>
    <!-- OG fjern username her også -->
    <EditorToolbar :char-count="charCount" :app-name="appName" />
    <textarea v-model="text" placeholder="Skriv koden din her.." />
  </section>
</template>
