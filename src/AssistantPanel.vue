<script setup lang="ts">
import { inject, type Ref } from "vue";
import { useMessages } from "./composables/useMessages";
import AssistantStatus from "./AssistantStatus.vue";

// BEFORE
// defineProps<{ userName: string }>();

// AFTER
const userName = inject<Ref<string>>("userName");

// const frozen = inject(<string>("userNameFrozen", "(ikke sendt)"));
const { messages, newMessage, messageCount, send } = useMessages();

// function testReadonly() {
//   userName.value = "Prøver å skrive";
// }
</script>

<template>
  <!-- <p>Frosset: {{ frozen }}</p> -->
  <!-- <button @click="testReadonly">Test readonly</button> -->
  <aside>
    <h2>Chat</h2>
    <p v-if="userName">Logget inn som: {{ userName }}</p>
    <p v-else>Ingen innlogget</p>
    <h2>Assistent {{ messageCount }}</h2>
    <AssistantStatus />
    <p v-if="useMessages.length === 0">Ingen messages enda!</p>
    <ul v-else>
      <li v-for="message in messages" :key="message.id" :class="message.role">
        <strong>{{ message.role === "user" ? userName : "Assistent" }}:</strong>
        {{ message.text }}
      </li>
    </ul>
    <input v-model="newMessage" @keyup.enter="send" placeholder="Ask for the code..." />
    <button @click="send">Send</button>
    <p>We shall see tomorrow!</p>
  </aside>
</template>
