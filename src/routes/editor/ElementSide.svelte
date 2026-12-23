<script lang="ts">
    import {Project} from "#lib/Project.svelte.ts";
    import type {State} from "#lib/Project.svelte.ts";
    import {Element} from "#lib/Element.svelte.ts";
    import Atop from "../reusables/Atop.svelte";
    let {project, projstate}: { project: Project, projstate: State } = $props();
</script>

{#snippet elementview(element: Element)}
    <p>{element.inId}</p>
    <div style="padding-left: 20px;">
        {#each element.children as child}
            {@render elementview(child)}
        {/each}
    </div>
{/snippet}
<Atop>
    <div class="sidebar" style="height: 60%; overflow-x: scroll;">
        <h2 style="margin:0;margin-top:15px;">Elements</h2>
        {#each project.elements as element}
            {@render elementview(element)}
        {/each}
    </div>
    <div class="sep"></div>
    <div class="sidebar" style="height:40%">

    </div>
</Atop>
<style>
    .sidebar {
        background-color: #303030;
        height: 100%;
        width: 350px;
        padding-left: 20px;
        overflow-y:scroll;
        scrollbar-width: small;
        scrollbar-color: #555 #303030;
    }
    .sep {
        height:5px;
        width:calc(350px + 20px);
        background-color: white;
    }
</style>