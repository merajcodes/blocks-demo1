import { graphqlClient } from 'lib/graphql-client';
import {
  AddDemoProductResponse,
  AddDemoProductParams,
} from '../types/DemoProduct.types';
import { GET_DEMOPRODUCT_QUERY } from '../graphql/queries';
import { INSERT_DEMOPRODUCT_MUTATION } from '../graphql/mutations';

export const getDemoProducts = async (context: {
  queryKey: [string, { pageNo: number; pageSize: number }];
}) => {
  const [, { pageNo, pageSize }] = context.queryKey;
  return graphqlClient.query({
    query: GET_DEMOPRODUCT_QUERY,
    variables: {
      input: {
        filter: '{}',
        sort: '{}',
        pageNo,
        pageSize,
      },
    },
  });
};

export const addDemoProduct = async (
  params: AddDemoProductParams
): Promise<AddDemoProductResponse> => {
  const response = await graphqlClient.mutate<AddDemoProductResponse>({
    query: INSERT_DEMOPRODUCT_MUTATION,
    variables: params,
  });
  return response;
};


