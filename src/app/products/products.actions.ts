import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { Product } from "./products.model";

export const ProductsActions  = createActionGroup({
    source: 'Products',
    events: {
        'Load Products': emptyProps(),
        'Load Products Success': props<{ products: Product[] }>(),
        'Load Products Failure': props<{ error: string }>(),
    }
});