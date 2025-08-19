/**
 * GraphQL Queries for Demo Product Management
 */

export const GET_DEMOPRODUCT_QUERY = `
  query DemoProducts($input: DynamicQueryInput) {
    DemoProducts(input: $input) {
      totalCount
      items {
        ItemId
        Name
        Price
        Stock
        CreatedBy
        CreatedDate
        LastUpdatedBy
        LastUpdatedDate
        IsDeleted
        Language
        OrganizationIds
      }
    }
  }
`;


