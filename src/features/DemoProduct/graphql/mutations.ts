/**
 * GraphQL Mutations for Demo Product Management
 */

export const INSERT_DEMOPRODUCT_MUTATION = `
  mutation InsertDemoProduct($input: DemoProductInsertInput!) {
    insertDemoProduct(input: $input) {
      itemId
      totalImpactedData
      acknowledged
    }
  }
`;

export const UPDATE_DEMOPRODUCT_MUTATION = `
  mutation UpdateDemoProduct($filter: String!, $input: DemoProductUpdateInput!) {
    updateDemoProduct(filter: $filter, input: $input) {
      itemId
      totalImpactedData
      acknowledged
    }
  }
`;

export const DELETE_DEMOPRODUCT_MUTATION = `
  mutation DeleteDemoProduct($filter: String!, $input: DemoProductDeleteInput!) {
    deleteDemoProduct(filter: $filter, input: $input) {
      itemId
      totalImpactedData
      acknowledged
    }
  }
`;


