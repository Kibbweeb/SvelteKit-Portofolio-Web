<script lang="ts">
  import { cn } from "$lib/utils";
  import { onMount } from "svelte";

  let className: string | undefined = undefined;
  export { className as class };

  export let number = 20;

  type MoteStyle = {
    top: string;
    left: string;
    delay: string;
    duration: string;
  };

  let moteStyles: MoteStyle[] = [];

  onMount(() => {
    // stays within the first viewport so the lower sections keep their calm
    const styles = [...new Array(number)].map(() => ({
      top: Math.floor(Math.random() * window.innerHeight) + "px",
      left: Math.floor(Math.random() * window.innerWidth) + "px",
      delay: Math.random() * 8 + "s",
      duration: Math.floor(Math.random() * 12 + 14) + "s",
    }));
    moteStyles = styles;
  });
</script>

{#each moteStyles as style}
  <span
    class={cn(
      "mote-item pointer-events-none absolute size-[3px] rounded-full bg-sigil",
      className
    )}
    style="top: {style.top}; left: {style.left}; --mote-duration: {style.duration}; --mote-delay: {style.delay};"
  ></span>
{/each}
