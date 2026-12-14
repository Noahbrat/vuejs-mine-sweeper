<template>
    <!-- Classic flag: red pennant on a pole with a stepped base. -->
    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <polygon points="9.8,1 1.8,5 9.8,9" :style="{ fill: 'var(--ms-flag, #f00)' }" />
        <g :style="{ fill: 'var(--ms-ink, #000)' }">
            <rect x="8.4" y="1" width="1.8" height="10" />
            <rect x="5.6" y="10.6" width="7.4" height="1.8" />
            <rect x="3.2" y="12.2" width="12.2" height="2.6" />
        </g>
    </svg>
</template>

<script>
  export default {
    name: "FlagIcon",
  }
</script>
