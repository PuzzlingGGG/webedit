// "abstract" class for elements to base on so autocomplete isnt evil..
import type { Component } from "svelte";
import Base from "./elements/Base.svelte";
export class Element {
    inId: string = "base"; // internal ID
    children: Element[];
    uuid: string = crypto.randomUUID();
    // @ts-ignore
    element: Component<{element:any}> = Base; // editable element

    constructor(children: Element[]) {
        this.children = $state(children);
    }

    public compile(): string {
        return "<!-- ?? -->";
    }
}