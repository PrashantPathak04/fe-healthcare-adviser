import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import { buildGetUsersQuery1 } from './query'
import { AppContext } from '../Context'

export default function ClaimShow() {
  const usercontext = useContext(AppContext);
  const { query, variables } = buildGetUsersQuery1(usercontext.userDetails.username, usercontext.userDetails.password);
  const { loading, error, data } = useQuery(gql`${query}`, { variables });
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  const claims = data.getUsers.claims;
  console.log("claims data", claims);
  return (
    <>
    {data &&
     <div style={{ padding: '20px' }}>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardContent>
          <Typography variant="h6" component="div">Claims</Typography>
          {claims.length === 0 ? (
            <Typography color="text.secondary">No claims found for this member.</Typography>
          ) : (
            <List>
              {claims.map((c, idx) => (
                <ListItem key={idx} alignItems="flex-start">
                  <ListItemText
                    primary={`${c.subjectName ?? 'Unknown'} — ${c.date ?? ''}`}
                    secondary={
                      <>
                        <Typography component="span" variant="body2" color="text.primary">{c.description}</Typography>
                        {` — ${c.status ?? ''} — $${c.amount ?? 0}`}
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </div>
    }
    </>
  )
}
