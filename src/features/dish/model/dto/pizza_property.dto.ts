import { Expose, Transform } from "class-transformer";
import { MenuItemDto } from "src/features/shared/menu_item/menu_item.dto";
import { PizzaPropertyType } from "../enum/pizza_property_type";

export class PizzaPropertyDto extends MenuItemDto {
    @Expose()
    @Transform(
        ({ obj }) => obj.pizzaPropertyType,
        { toClassOnly: true },
    )
    type!: PizzaPropertyType;

    @Expose()
    price!: number;
}