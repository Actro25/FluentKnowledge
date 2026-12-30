export enum TypeOfMaterial {
    Deck,
    Lesson,
    Course,
}

export type Material = {
    title: string;
    subTitle: string;
    quantity: number;
    progress: number;
    typeOfMaterial: TypeOfMaterial;
};