<script setup lang="ts">
import { inject } from "vue";
import { setUserNameKey, userNameKey } from "./injection-keys";

// BEFORE
// defineProps<{ userName: string }>();
// const emit = defineEmits<{ "update:userName": [value: string] }>();

// AFTER
const userName = inject(userNameKey);
const setUserName = inject(setUserNameKey); //DONT NEED THE OTHER COZ TYPESCRIPT VET!!!
</script>

<template>
  <header>
    <h1>Code Collab</h1>
    <input
      :value="userName"
      @input="setUserName(($event.target as HTMLInputElement).value)"
      placeholder="Skriv navnet ditt..."
    />
    <slot />
  </header>
</template>

<style scoped></style>
