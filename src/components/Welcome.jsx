import React, { useState,useContext } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import './Welcome.css'
import { AppContext } from '../Context'

const Welcome = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const usercontext=useContext(AppContext);
    
    const handleLogin = (e) => {
        e.preventDefault()
        usercontext.login({username, password});
    }

    return (
        <Card
            sx={{ p: 2, maxWidth: 400, mx: 'auto', mt: 4 }}
            className="welcome-card"
        >
            <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                    Welcome HealthCare Adviser
                </Typography>

                <Box component="form" onSubmit={handleLogin} sx={{ display: 'grid', gap: 2 }}>
                    <TextField
                        label="User name"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        size="small"
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        size="small"
                        fullWidth
                    />

                    <Button type="submit" variant="contained" onClick={handleLogin}>
                        Login
                    </Button>
                </Box>
            </CardContent>
        </Card>
    )
}

export default Welcome