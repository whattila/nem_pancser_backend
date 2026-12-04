import { Expose, Type } from "class-transformer";
import { DishAccessoryDto } from "./dish_accessory.dto";

export class DishOptionsDto {
    @Expose()
    @Type(() => DishAccessoryDto)
    sideDishes!: DishAccessoryDto[];

    @Expose()
    @Type(() => DishAccessoryDto)
    meatOptions!: DishAccessoryDto[];
}