import { Expose, Type } from "class-transformer";
import { PizzaPropertyDto } from "./pizza_property.dto";

export class PizzaPropertiesDto {
    @Expose()
    @Type(() => PizzaPropertyDto)
    sizes!: PizzaPropertyDto[];

    @Expose()
    @Type(() => PizzaPropertyDto)
    sauces!: PizzaPropertyDto[];

    @Expose()
    @Type(() => PizzaPropertyDto)
    toppings!: PizzaPropertyDto[];
}