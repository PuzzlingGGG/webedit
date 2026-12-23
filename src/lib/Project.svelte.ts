import {Element} from "./Element.svelte.ts";

export class Project {
    name: string;
    elements: Element[]; // TEMP replace any with generic element type

    constructor(name: string, elements: Element[] = []) {
        this.name = $state(name);
        this.elements = $state(elements);
    }

    public compile(): string {
        let txt = "";
        for(let element of this.elements) {
            txt += element.compile();
        }
        return txt;
    }
}

export type State = {
    target: null | Element;
}