import { Expose, Transform } from "class-transformer";
import { DishAccessoryType } from "../enum/dish_accessory_type";
import { MenuItemDto } from "src/features/shared/menu_item/menu_item.dto";

export class DishAccessoryDto extends MenuItemDto {
    @Expose()
    @Transform(
        ({ obj }) => obj.dishAccessoryType,
        { toClassOnly: true },
    )
    type!: DishAccessoryType;

    @Expose()
    price!: number;
}