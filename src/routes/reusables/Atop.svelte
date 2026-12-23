<script lang="ts">
    let {otherstyles = null, children} = $props();
</script>

<div class="beside" style={otherstyles}>
    {@render children()}
</div>

<style>
    .beside {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
</style>