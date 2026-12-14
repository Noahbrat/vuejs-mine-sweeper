<template>
    <!-- Classic mine: round body, eight spikes, square glint. --ms-ink lets themes recolour it. -->
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <g :style="{ stroke: 'var(--ms-ink, #000)' }" stroke-linecap="round">
            <line x1="8" y1="1.5" x2="8" y2="14.5" stroke-width="1.6" />
            <line x1="1.5" y1="8" x2="14.5" y2="8" stroke-width="1.6" />
            <line x1="3.6" y1="3.6" x2="12.4" y2="12.4" stroke-width="1.3" />
            <line x1="12.4" y1="3.6" x2="3.6" y2="12.4" stroke-width="1.3" />
        </g>
        <circle cx="8" cy="8" r="4.8" :style="{ fill: 'var(--ms-ink, #000)' }" />
        <rect x="5.6" y="5.6" width="2" height="2" fill="#fff" />
    </svg>
</template>

<script>
  export default {
    name: "MineIcon",
  }
</script>
