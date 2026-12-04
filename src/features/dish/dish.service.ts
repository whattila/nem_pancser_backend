import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DishCategory } from './model/schema/dish_category.schema';
import { plainToInstance } from 'class-transformer';
import { DishCategoryDto } from './model/dto/dish_category.dto';
import { DishHeaderDto } from './model/dto/dish_header.dto';
import { MenuItem } from '../shared/menu_item/menu_item.schema';
import { DishDto } from './model/dto/dish.dto';
import { DishAccessoryDto } from './model/dto/dish_accessory.dto';
import { DishAccessoryType } from './model/enum/dish_accessory_type';
import { Allergen } from './model/schema/allergen.schema';
import { DishOptionsDto } from './model/dto/dish_options_dto';
import { PizzaPropertiesDto } from './model/dto/pizza_properties_dto';
import { PizzaPropertyType } from './model/enum/pizza_property_type';

@Injectable()
export class DishService {
  constructor(
    @InjectModel(DishCategory.name) private readonly dishCategoryModel: Model<DishCategory>,
    @InjectModel(MenuItem.name) private readonly menuItemModel: Model<MenuItem>
  ) {}

  async getAllDishCategories(): Promise<DishCategoryDto[]> {
    const dishCategories = await this.dishCategoryModel.find().select('name').lean();
    return plainToInstance(DishCategoryDto, dishCategories, { excludeExtraneousValues: true });
  }

  async getDishesByCategory(categoryId: string): Promise<DishHeaderDto[]> {
    const dishes = await this.menuItemModel.find({ dishCategories: categoryId }).select('name price').lean();
    return plainToInstance(DishHeaderDto, dishes, { excludeExtraneousValues: true });
  }

  async getDishById(id: string): Promise<DishDto> {
    const dish = await this.menuItemModel
      .findById(id)
      .populate<{ allergens: Pick<Allergen, 'name'>[] }>({
        path: 'allergens',
        select: 'name -_id',
      })
      .lean();

    if (!dish) {
      throw new NotFoundException('A fogás nem található');
    }
    
    return plainToInstance(
      DishDto,
      {
        ...dish,
        allergens: dish.allergens?.map(allergen => allergen.name),
      },
      {
        excludeExtraneousValues: true,
        exposeUnsetFields: false,
      }
    );
  }

  async getDishOptions(): Promise<DishOptionsDto> {
    const sideDishes = await this.menuItemModel
      .find({ dishAccessoryType: DishAccessoryType.SIDE_DISH })
      .select('name price')
      .lean();

    const meatOptions = await this.menuItemModel
      .find({ dishAccessoryType: DishAccessoryType.MEAT_OPTION })
      .select('name price')
      .lean();

    return plainToInstance(
      DishOptionsDto,
      {
        sideDishes: sideDishes,
        meatOptions: meatOptions,
      },
      {
        excludeExtraneousValues: true,
        exposeUnsetFields: false
      }
    );
  }

  async getSaladExtras(): Promise<DishAccessoryDto[]> {
    const saladExtras = await this.menuItemModel
      .find({ dishAccessoryType: DishAccessoryType.SALAD_EXTRA })
      .select('name price dishAccessoryType')
      .lean();

    return plainToInstance(
      DishAccessoryDto,
      saladExtras,
      {
        excludeExtraneousValues: true,
        exposeUnsetFields: false 
      }
    );
  }

  async getPizzaProperties(): Promise<PizzaPropertiesDto> {
    const sizes = await this.menuItemModel
      .find({ pizzaPropertyType: PizzaPropertyType.SIZE })
      .select('name price')
      .lean();

    const sauces = await this.menuItemModel
      .find({ pizzaPropertyType: PizzaPropertyType.SAUCE })
      .select('name price')
      .lean();

    const toppings = await this.menuItemModel
      .find({ pizzaPropertyType: PizzaPropertyType.TOPPING })
      .select('name price')
      .lean();

    return plainToInstance(
      PizzaPropertiesDto,
      {
        sizes: sizes,
        sauces: sauces,
        toppings: toppings,
      },
      {
        excludeExtraneousValues: true,
        exposeUnsetFields: false
      }
    );
  }
}
