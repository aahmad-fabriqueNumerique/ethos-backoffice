<script setup lang="ts">
/**
 * Search icon button opening a small menu to look a song up on the COMDT
 * catalogue or on Archive.org (audio items with an MP3 file), in a new tab.
 */
const props = defineProps<{ title?: string }>();
const { t } = useI18n();

const menu = ref();
const items = computed(() => [
  {
    label: t("newSong.labels.comdtCatalogueSearch"),
    icon: "pi pi-external-link",
    url: getComdtCatalogueSearchUrl(props.title),
    target: "_blank",
  },
  {
    label: t("newSong.labels.archiveOrgSearch"),
    icon: "pi pi-external-link",
    url: getArchiveOrgSearchUrl(props.title),
    target: "_blank",
  },
]);

const toggle = (event: Event) => menu.value?.toggle(event);
</script>

<template>
  <Button
    type="button"
    icon="pi pi-search"
    class="p-button-rounded p-button-text p-button-sm"
    :aria-label="t('newSong.labels.audioSearch')"
    aria-haspopup="true"
    @click="toggle"
  />
  <Menu ref="menu" :model="items" popup />
</template>
