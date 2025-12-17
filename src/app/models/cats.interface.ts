import { CatBreedInterface } from "./cat-breed.interface";

export interface CatsInterface {
    id: string;
    width: number;
    height: number;
    url: string;
    breeds?: CatBreedInterface[];
}
