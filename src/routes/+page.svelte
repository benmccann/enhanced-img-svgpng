<script>
    let { data } = $props();
</script>

<h1>Welcome to SvelteKit</h1>

{#each data.images as image}
    <enhanced:img src={image} />
{/each}
