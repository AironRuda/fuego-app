import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CartUseCases } from "../../domain/CartUseCases";
import {
  ICartItem,
  IEditItemData,
  IGetOrderTimelineCriteria,
} from "../../domain/models";
import { PrismaCartRepository } from "../../infrastructure/PrismaCartRepository";

const cartUseCase = new CartUseCases(new PrismaCartRepository());

export const useCreateOrder = () => {
  const mutation = useMutation({
    mutationFn: () => cartUseCase.createOrder(),
  });
  return {
    createOrder: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (item: ICartItem) => cartUseCase.addToCart(item),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-order"] });
    },
  });
  return {
    addToCart: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};

export const useEditItem = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (editItemData: IEditItemData) =>
      cartUseCase.editItem(editItemData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-order"] });
    },
  });
  return {
    editItem: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};

export const useGetOrderById = (orderId: string | null) => {
  const query = useQuery({
    queryKey: ["get-order", orderId],
    queryFn: () => cartUseCase.getOrderById(orderId),
    enabled: !!orderId,
  });
  return {
    order: query.data,
    isLoading: query.isPending,
    error: query.error,
  };
};

export const useRemoveItem = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (params: { orderId: string; itemIndex: number }) =>
      cartUseCase.removeItem(params.orderId, params.itemIndex),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-order"] });
    },
  });
  return {
    removeItem: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};

export const usePlaceOrder = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (orderId: string) => cartUseCase.placeOrder(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-order"] });
    },
  });
  return {
    placeOrder: mutation.mutateAsync,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
};

export const useGetOrderTimeline = (criteria: IGetOrderTimelineCriteria) => {
  const query = useQuery({
    queryKey: ["get-order-timeline", criteria],
    queryFn: () => cartUseCase.getOrderTimeline(criteria),
  });
  return {
    getOrderTimeline: query.data,
    isLoading: query.isPending,
    error: query.error,
  };
};
