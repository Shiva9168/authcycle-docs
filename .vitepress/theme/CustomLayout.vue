<script setup lang="ts">
import DefaultTheme, { VPButton } from "vitepress/theme";
import HomeInstallButton from "./HomeInstallButton.vue";

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <template #home-hero-actions-after>
      <div class="home-actions-row">
        <HomeInstallButton />
        <VPButton theme="alt" text="Docs" href="/docs/overview" />
        <VPButton
          theme="alt"
          text="GitHub"
          href="https://github.com/Shiva9168/Authenticator"
        />
      </div>
    </template>
  </Layout>
</template>
