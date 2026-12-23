<script lang="ts">
    import favicon from "#lib/assets/favicon.svg";
    import type { LayoutProps } from "./$types";
    import "@fontsource-variable/inter";

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <style>
        body {
            margin: 0;
            padding: 0;
            color:white;
            overflow-y: hidden;
            overflow-x: hidden;
        }
        * {
            font-family: 'Inter Variable', system-ui, sans-serif;
        }
    </style>
</svelte:head>

{@render children()}
