import { Expose } from "class-transformer";
import { MenuItemDto } from "src/features/shared/menu_item/menu_item.dto";

export class DishAccessoryDto extends MenuItemDto {
    @Expose()
    price?: number;
}