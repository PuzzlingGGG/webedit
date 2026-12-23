<script lang="ts">
    import {Project} from "#lib/Project.svelte.ts";
    import Beside from "./reusables/Beside.svelte";
    import Topbar from "./editor/Topbar.svelte";
    import {Element} from "#lib/Element.svelte.ts";

    let project: Project | null = $state(null);
</script>
<svelte:head>
    {#if project == null}
        <title>WebEdit</title>
    {:else}
        <title>{project.name} - WebEdit</title>
    {/if}
</svelte:head>

{#if project == null}
    <div class="main">
        <Beside>
            <h1 style="color: #46C4F2;">Web</h1>
            <h1 style="color: #F27746;">Edit</h1>
            <p style="color: #888; padding-top: 13px;">v0.0.1 beta</p>
        </Beside>
        <button style="margin-top: auto; margin-bottom: 5px;" onclick={()=> {
            let name = prompt("Project name", "New Project")?.trim();
            if(name == null) {
                return;
            } else if(name == "") {
                name = "New Project";
            }
            project = new Project(name);
            project.elements.push(new Element([])); // temp
        }}>
            + New project
        </button>
        <button style="margin-bottom: 25px;" onclick={()=> {
            // TODO: load from file
            alert("not added yet");
        }}>
            Load Project
        </button>
    </div>
{:else}
    <div class="main nomid">
        <Topbar {project} />
    </div>
{/if}

<style>
    .main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        background-color: #1e1e1e;
    }
    .nomid {
        justify-content: flex-start;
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