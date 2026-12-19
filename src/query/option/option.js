import { queryOptions } from "@tanstack/react-query";
import { queryKeys } from "../queryKeys";
import {
  getDataCategories,
  getDataLearning,
  getDataStores,
} from "../../api/api";
import { getDataProducts } from "../../api/api";
export const productsInfiniteOption = () => {
  return queryOptions({
    queryKey: queryKeys.productsInfinite,

    queryFn: ({ pageParam }) => getDataProducts(pageParam),

    initialPageParam: 1,

    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length === 5) {
        return allPages.length + 1;
      } else {
        return undefined;
      }
    },

    staleTime: 1000 * 60 * 5,
  });
};
export const categoriesOption = () => {
  return queryOptions({
    queryKey: queryKeys.categories,
    queryFn: getDataCategories,
    staleTime: 1000 * 60 * 5,
  });
};

export const storesOption = () => {
  return queryOptions({
    queryKey: queryKeys.stores,
    queryFn: getDataStores,
    staleTime: 1000 * 60 * 5,
  });
};

export const learningOption = () => {
  return queryOptions({
    queryKey: queryKeys.learning,
    queryFn: getDataLearning,
    staleTime: 1000 * 60 * 5,
  });
};
export const productsOption = () => {
  return queryOptions({
    queryKey: queryKeys.products,
    queryFn: getDataProducts,
    staleTime: 1000 * 60 * 5,
  });
};
