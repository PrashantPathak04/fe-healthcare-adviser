/**
 * Build a GraphQL query and variables for fetching users.
 * This returns an object with `query` (string) and `variables` (object).
 *
 * Usage:
 *   import buildGetUsersQuery from './components/query'
 *   const { query, variables } = buildGetUsersQuery('alice', 's3cret')
 *   fetch('/graphql', { method: 'POST', body: JSON.stringify({ query, variables }) })
 */

const buildGetUsersQuery = (username, password) => ({
    query: `
        query {
            getUsers(username: "${username}", password: "${password}") {
                name
                age
                gender
                email
                dependents {
                    name
                    __typename
                }
                plan {
                    name
                    type
                    status
                    effectiveDate
                    coverageEndDate
                    summary
                    __typename
                }
                claims {
                    subjectId
                    subjectName
                    date
                    description
                    status
                    amount
                    __typename
                }
                planRecommendation
                __typename
            }
        }
    `,
    variables: { username, password },
})

 export const buildGetUsersQuery1 = (username, password) => ({
    query: `
        query {
            getUsers(username: "${username}", password: "${password}") {
               
                claims {
                    subjectId
                    subjectName
                    date
                    description
                    status
                    amount
                    __typename
                }
                __typename}
        }
    `,
    variables: { username, password },
})
export default buildGetUsersQuery;