import { createContext, useState, useMemo } from 'react'

// public context shape - keep keys stable to avoid breaking consumers
 export const AppContext = createContext({
    islogin: false,
    userDetails: { username: '', password: '' },
    login: () => {},
    logout: () => {},
})

const AppProvider = ({ children }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' })
    const setlogin = (detail = {}) => {
        const username = detail?.username ?? ''
        const password = detail?.password ?? ''
        setCredentials({ username, password })
    }

    const logout = () => setCredentials({ username: '', password: '' })

    const value = useMemo(() => ({
        islogin: Boolean(credentials.username && credentials.password),
        userDetails: { username: credentials.username, password: credentials.password },
        login: setlogin,
        logout,
    }), [credentials])

    return <AppContext value={value}>{children}</AppContext>
}

export default AppProvider
