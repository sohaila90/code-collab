<script setup lang="ts">
import { inject } from "vue";

const userName = inject("displayName");
</script>

<template>
  <p class="status">
    {{ userName ? `${userName} er innlogget` : "Ingen innlogget" }}
  </p>
</template>
