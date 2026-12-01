<script setup lang="ts">
import { computed, provide, readonly, ref } from "vue";
import { setUserNameKey, userNameKey } from "./injection-keys";

// FJERN username fra props
defineProps<{ charCount: number; appName: string }>();
// OG injiser den
// const userName = inject<Ref<string>>("userName", ref(""));

const userName = ref("");
provide(userNameKey, readonly(userName));
provide(setUserNameKey, (name: string) => {
  userName.value = name;
});

const statusText = computed(() =>
  userName.value ? `${userName.value} redigerer` : "Skriv navnet ditt for å starte",
);
</script>

<template>
  <div class="toolbar">
    <span class="status">{{ statusText }}</span>
    <span class="char">{{ charCount }}</span>
    <span class="app">{{ appName }}</span>
  </div>
</template>

<style scoped></style>
