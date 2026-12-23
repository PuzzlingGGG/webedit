<script lang="ts">
    import {Project} from "#lib/Project.svelte.ts";
    let {project}: { project: Project } = $props();
</script>

<div class="header">
    <input type="text" bind:value={project.name} onblur={() => {
        if (project.name.trim() === "") {
            project.name = "Project";
        }
    }}>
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
    input {
        field-sizing: content;
        min-width: 10px;
        background-color: #00000000;
        border:none;
        color:white;
        font-size:19px;
    }
    input:hover {
        background-color: #ffffff49;
    }
    input:focus {
        background-color: #ffffff;
        color:black;
    }
</style>