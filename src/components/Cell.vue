<template>
    <td @click.exact="onCellClick()" @click.shift="onShiftClick()" @contextmenu.prevent="onRightClick()"
        @touchstart.passive="onTouchStart" @touchmove.passive="onTouchMove"
        @touchend="onTouchEnd" @touchcancel="cancelLongPress"
        :class="isClass">
        <span v-if="showNumber" class="num" :class="'n' + number">{{ number }}</span>
        <FlagIcon v-else-if="icon === 'flag'" class="game-cell" />
        <MineIcon v-else-if="icon === 'bomb'" class="game-cell" />
    </td>
</template>

<script>
  import FlagIcon from './icons/FlagIcon.vue'
  import MineIcon from './icons/MineIcon.vue'

  const LONG_PRESS_MS = 450;
  const MOVE_TOLERANCE_PX = 10;
  // Android fires contextmenu during a long-press; ignore it for this long after a touch.
  const TOUCH_CONTEXTMENU_GUARD_MS = 800;

  export default {
    name: "Cell",
    data: function() {
      return {
        pressTimer: null,
        longPressed: false,
        touchStartX: 0,
        touchStartY: 0,
        lastTouchAt: 0,
      }
    },
    props: {
      w: Number,
      h: Number,
      number: Number,
      isMine: Boolean,
      hasClicked: Boolean,
      flagged: Boolean,
      alive: Boolean,
      victory: Boolean,
    },
    methods: {
      onCellClick() {
        if (this.alive) {
          this.$emit('cell-click', [this.w - 1, this.h - 1]);
        }
      },
      onRightClick() {
        // A long-press already flagged (or deliberately didn't); don't toggle a second time.
        if (Date.now() - this.lastTouchAt < TOUCH_CONTEXTMENU_GUARD_MS) {
          return;
        }
        if (this.alive) {
          this.$emit('cell-flag', [this.w - 1, this.h - 1]);
        }
      },
      onShiftClick() {
        if (this.alive) {
          this.$emit('cell-flag', [this.w - 1, this.h - 1]);
        }
      },
      onTouchStart(event) {
        this.lastTouchAt = Date.now();
        this.longPressed = false;
        this.cancelLongPress();
        if (!this.alive || event.touches.length > 1) {
          return;
        }
        this.touchStartX = event.touches[0].clientX;
        this.touchStartY = event.touches[0].clientY;
        this.pressTimer = setTimeout(() => {
          this.pressTimer = null;
          this.longPressed = true;
          if (navigator.vibrate) {
            navigator.vibrate(25);
          }
          this.$emit('cell-flag', [this.w - 1, this.h - 1]);
        }, LONG_PRESS_MS);
      },
      onTouchMove(event) {
        const touch = event.touches[0];
        if (Math.abs(touch.clientX - this.touchStartX) > MOVE_TOLERANCE_PX
          || Math.abs(touch.clientY - this.touchStartY) > MOVE_TOLERANCE_PX) {
          this.cancelLongPress();
        }
      },
      onTouchEnd(event) {
        this.lastTouchAt = Date.now();
        this.cancelLongPress();
        if (this.longPressed) {
          // Cancelling touchend suppresses the synthesized click, so a long-press never digs.
          event.preventDefault();
          this.longPressed = false;
        }
      },
      cancelLongPress() {
        if (this.pressTimer) {
          clearTimeout(this.pressTimer);
          this.pressTimer = null;
        }
      },
    },
    beforeUnmount() {
      this.cancelLongPress();
    },
    computed: {
      lost() {
        return !this.alive && !this.victory;
      },
      wrongFlag() {
        return this.lost && this.flagged && !this.isMine;
      },
      showNumber() {
        return this.hasClicked && !this.isMine && !this.flagged && this.number > 0;
      },
      icon() {
        if (this.wrongFlag) {
          return 'bomb';
        }
        if (this.flagged || (this.victory && this.isMine)) {
          return 'flag';
        }
        if (this.isMine && (this.lost || this.hasClicked)) {
          return 'bomb';
        }
        return null;
      },
      isClass() {
        if (this.wrongFlag) {
          return 'clicked wrong-flag';
        }
        if (this.flagged || (this.victory && this.isMine)) {
          return 'flagged';
        }
        if (this.isMine && this.lost) {
          return this.hasClicked ? 'clicked mine' : 'clicked';
        }
        return this.hasClicked ? 'clicked' : '';
      }
    },
    components: {
      FlagIcon,
      MineIcon,
    },
  }
</script>

<style scoped>
    .game-cell {
        width: 20px;
        height: 20px;
        vertical-align: middle;
    }
    /* Classic look: raised bevelled tiles that flatten when revealed */
    td {
        box-sizing: border-box;
        width: 30px;
        height: 30px;
        min-width: 30px;
        background-color: #c0c0c0;
        vertical-align: middle;
        text-align: center;
        cursor: pointer;
        padding: 0;
        border-style: solid;
        border-width: 3px;
        border-color: #fff #7b7b7b #7b7b7b #fff;
        /* No iOS callout, text selection or tap flash on long-press */
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
    }
    td.clicked {
        border-width: 1px 0 0 1px;
        border-color: #7b7b7b;
        cursor: default;
    }
    td.mine {
        background-color: #f00;
    }
    td.wrong-flag {
        position: relative;
    }
    td.wrong-flag::after {
        content: "\2715";
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f00;
        font: bold 22px/1 Arial, sans-serif;
    }
    .num {
        font: bold 18px/1 Tahoma, Verdana, Arial, sans-serif;
    }
    .n1 { color: #0000ff; }
    .n2 { color: #008000; }
    .n3 { color: #ff0000; }
    .n4 { color: #000080; }
    .n5 { color: #800000; }
    .n6 { color: #008080; }
    .n7 { color: #000000; }
    .n8 { color: #808080; }

    /* Theme-specific Cell styles */
    .theme-modern td {
        background-color: #f7fafc;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        transition: all 0.2s ease;
    }

    .theme-modern td:hover {
        background-color: #edf2f7;
        transform: scale(1.02);
    }

    .theme-modern td.clicked {
        background-color: #e2e8f0;
        border: 1px solid #cbd5e0;
    }

    .theme-modern td.mine {
        background-color: #feb2b2;
        border: 1px solid #f56565;
    }

    .theme-dark td {
        background-color: #4a5568;
        border: 1px solid #2d3748;
        color: #e2e8f0;
    }

    .theme-dark td:hover {
        background-color: #2d3748;
    }

    .theme-dark td.clicked {
        background-color: #2d3748;
        border: 1px solid #1a202c;
    }

    .theme-dark td.mine {
        background-color: #e53e3e;
        border: 1px solid #c53030;
    }

    /* Light ink so the mine and flag pole stand out on dark tiles */
    .theme-dark td {
        --ms-ink: #e2e8f0;
        --ms-flag: #fc8181;
    }
    .theme-dark td.mine {
        --ms-ink: #1a202c;
    }

    /* Lighter number palette so digits read on the dark revealed tiles */
    .theme-dark .n1 { color: #63b3ed; }
    .theme-dark .n2 { color: #68d391; }
    .theme-dark .n3 { color: #fc8181; }
    .theme-dark .n4 { color: #b794f4; }
    .theme-dark .n5 { color: #f6ad55; }
    .theme-dark .n6 { color: #4fd1c5; }
    .theme-dark .n7 { color: #e2e8f0; }
    .theme-dark .n8 { color: #a0aec0; }
</style>