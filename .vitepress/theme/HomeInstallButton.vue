<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { withBase } from "vitepress";

type BrowserKey = "chrome" | "edge" | "firefox";

const STORES: Record<BrowserKey, { label: string; url: string }> = {
  chrome: {
    label: "Add to Chrome",
    url: "https://chromewebstore.google.com/detail/jepgdfihnhhjhbcljghedaafdpdmapee",
  },
  edge: {
    label: "Add to Edge",
    url: "https://microsoftedge.microsoft.com/addons/detail/chjjndiamihccmmgehijjoipnopdniom",
  },
  firefox: {
    label: "Add to Firefox",
    url: "https://addons.mozilla.org/en-US/firefox/addon/authcycle-2fa-authenticator/",
  },
};

const detectedBrowser = ref<BrowserKey>("chrome");
const isOpen = ref(false);
const rootRef = ref<HTMLElement | null>(null);

const primaryStore = computed(() => STORES[detectedBrowser.value]);
const otherStores = computed(() =>
  (Object.keys(STORES) as BrowserKey[])
    .filter((key) => key !== detectedBrowser.value)
    .map((key) => ({ key, ...STORES[key] }))
);

function detectBrowser(): BrowserKey {
  if (typeof navigator === "undefined") {
    return "chrome";
  }
  const ua = navigator.userAgent;
  if (ua.includes("Edg/")) {
    return "edge";
  }
  if (ua.includes("Firefox")) {
    return "firefox";
  }
  return "chrome";
}

function onDocClick(event: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    isOpen.value = false;
  }
}

onMounted(() => {
  detectedBrowser.value = detectBrowser();
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocClick);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div ref="rootRef" class="action install-split-wrap">
    <div class="install-split">
      <a
        class="VPButton medium brand install-main"
        :href="primaryStore.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ primaryStore.label }}
      </a>
      <button
        type="button"
        class="VPButton medium brand install-toggle"
        aria-label="Other browsers and download options"
        aria-haspopup="menu"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path
            d="M2.5 4.5L6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <div v-if="isOpen" class="install-menu" role="menu">
      <a
        v-for="item in otherStores"
        :key="item.key"
        class="install-menu-item"
        role="menuitem"
        :href="item.url"
        target="_blank"
        rel="noopener noreferrer"
        @click="isOpen = false"
      >
        {{ item.label }}
      </a>
      <div class="install-menu-divider"></div>
      <a
        class="install-menu-item"
        role="menuitem"
        :href="withBase('/docs/install-and-update')"
        @click="isOpen = false"
      >
        Manual / GitHub Releases
      </a>
    </div>
  </div>
</template>

<style scoped>
.install-split-wrap {
  position: relative;
  display: inline-flex;
}

.install-split {
  display: inline-flex;
  align-items: stretch;
  height: 40px;
}

.install-main,
.install-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  border: 1px solid var(--vp-button-brand-border);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.install-main {
  padding: 0 16px 0 20px;
  border-radius: 20px 0 0 20px;
  white-space: nowrap;
}

.install-toggle {
  padding: 0 13px 0 11px;
  border-radius: 0 20px 20px 0;
  border-left: 1px solid rgba(128, 128, 128, 0.35);
}

.install-main:hover,
.install-toggle:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}

.install-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 215px;
  padding: 6px;
  border-radius: 12px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
  z-index: 30;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
}

.install-menu-item {
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
}

.install-menu-item:hover {
  background: var(--vp-c-default-soft);
}

.install-menu-divider {
  height: 1px;
  margin: 4px 6px;
  background: var(--vp-c-divider);
}
</style>
