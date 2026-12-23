export class Project {
    name: string;
    elements: any[]; // TEMP replace any with generic element type

    constructor(name: string, elements: any[] = []) {
        this.name = $state(name);
        this.elements = $state(elements);
    }

    public compile(): string {
        return "";
    }
}