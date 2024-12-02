<template>
    <div v-if="user">
        {{ user.email }}
    </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth';

const { user } = useAuth();

</script>