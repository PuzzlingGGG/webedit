export class Project {
    constructor(
        public name: string,
        public elements: any[] = [], // TEMP replace any with generic element type
    ) {}

    public compile(): string {
        return "";
    }
}