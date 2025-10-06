import React,{useContext} from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import buildGetUsersQuery from './query';
import { AppContext } from '../Context'

export default function Header() {
const usercontext = useContext(AppContext);
const { query, variables } = buildGetUsersQuery(usercontext.userDetails.username, usercontext.userDetails.password);
const { loading, error, data } = useQuery(gql`${query}`, { variables });

if (loading) return <p>Loading...</p>;
if (error) return <p>Error : {error.message}</p>;
const user=data.getUsers;
const palnRecommendation=user.planRecommendation;
const currentPlan=user.plan[0]; 
console.log("usercontext in header",user, palnRecommendation, currentPlan);
  return (
    <>
    { data && 
    <Grid container spacing={2} sx={{ padding: 2 }} alignItems="stretch">
      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <CardContent>
            <Typography variant="h6" component="div">User Details</Typography>
            <Typography color="text.secondary">Name: {user.name ?? '—'}</Typography>
            <Typography color="text.secondary">Email: {user.email ?? '—'}</Typography>
            <Typography color="text.secondary">Age: {user.age ?? '—'}</Typography>
            <Typography color="text.secondary">Gender: {user.gender ?? '—'}</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <CardContent>
            <Typography variant="h6" component="div">Plan Recommendation</Typography>
            <Typography color="text.secondary">{palnRecommendation ?? 'Could not generate a recommendation at this time.'}</Typography>
            {palnRecommendation && (
              <Typography color="text.secondary">Suggested plan: {palnRecommendation}</Typography>
            )}
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <CardContent>
            <Typography variant="h6" component="div">Current Plan</Typography>
            {currentPlan ? (
              <>
                <Typography color="text.secondary">Plan: {currentPlan.name}</Typography>
                <Typography color="text.secondary">Status: {currentPlan.status}</Typography>
                <Typography color="text.secondary">Effective: {currentPlan.effectiveDate}</Typography>
                <Typography color="text.secondary">Ends: {currentPlan.coverageEndDate}</Typography>
              </>
            ) : (
              <Typography color="text.secondary">No current plan on file.</Typography>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
    }
    </>
  )
}
