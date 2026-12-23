<script lang="ts">
    import {Project} from "#lib/Project.ts";
    import Beside from "./reusables/Beside.svelte";

    let project: Project | null = null;
</script>

{#if project == null}
    <div class="main">
        <Beside>
            <h1 style="color: #46C4F2;">Web</h1>
            <h1 style="color: #F27746;">Edit</h1>
            <p style="color: #888; padding-top: 13px;">v0.0.1 beta</p>
        </Beside>
        <button style="margin-top: auto; margin-bottom: 5px;">
            + New project
        </button>
        <button style="margin-bottom: 25px;">
            Load Project
        </button>
    </div>
{/if}

<style>
    .main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
    }
    button {
        background-color: #46C4F2;
        outline: none; 
        border: none;
        border-radius: 10px;
        padding: 10px;
        font-size: 17px;
        width: 150px;
        border-width: 2px;
        border-color: #2a5769;
        border-style: solid;
    }
    button:hover {
        background-color: #2d687e;
        cursor: pointer;
        color: white;
    }
    h1 {
        font-size: 50px;
    }
    p {
        font-size: 25px;
    }
</style>