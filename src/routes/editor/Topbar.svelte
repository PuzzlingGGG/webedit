<script lang="ts">
    import {Project} from "#lib/Project.svelte.ts";
    let {project}: { project: Project } = $props();
</script>

<div class="header">
    <p>{project.name}</p>
</div>

<style>
    .header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        padding-left: 20px;
        width: 100%;
        height: 35px;
        background-color: #383838;
    }
</style>