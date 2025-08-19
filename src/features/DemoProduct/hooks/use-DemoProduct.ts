import { useGlobalQuery, useGlobalMutation } from 'state/query-client/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from 'hooks/use-toast';
import { useTranslation } from 'react-i18next';
import { AddDemoProductParams } from '../types/DemoProduct.types';
import {
  getDemoProducts,
  addDemoProduct,
} from '../services/DemoProduct.service';

interface DemoProductQueryParams {
  pageNo: number;
  pageSize: number;
}

export const useGetDemoProducts = (params: DemoProductQueryParams) => {
  return useGlobalQuery({
    queryKey: ['DemoProduct', params],
    queryFn: getDemoProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    onError: (error) => {
      throw error;
    },
  });
};

export const useAddDemoProduct = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { t } = useTranslation();

  return useGlobalMutation({
    mutationFn: (params: AddDemoProductParams) => addDemoProduct(params),
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] === 'DemoProduct',
      });

      if (data.insertDemoProduct?.acknowledged) {
        toast({
          variant: 'success',
          title: t('DEMOPRODUCT_ITEM_ADDED'),
          description: t('DEMOPRODUCT_ITEM_SUCCESSFULLY_CREATED'),
        });
      }
    },
    onError: (error) => {
      throw error;
    },
  });
};


