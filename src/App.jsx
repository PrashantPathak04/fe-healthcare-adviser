import { useContext } from 'react'
import './App.css'
import Welcome from './components/Welcome';
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import Header from './components/Header';
import ClaimShow from './components/ClaimShow';
import { AppContext } from './Context';

const client = new ApolloClient({
  link: new HttpLink({ uri: "https://be-healthcare-adviser.onrender.com/" }),
  cache: new InMemoryCache(),
});




function App() {
  const usercontext=useContext(AppContext);

// const { query, variables } = buildGetUsersQuery(loginDeatils.username, loginDeatils.password);
 
//   useEffect(() => {
//     if (loginDeatils.username && loginDeatils.password) {
//       client.query({
//       query: gql`${query}`,
//         }).then((result) => console.log(result));
//     }}, [loginDeatils]);
   
 console.log("usercontext",usercontext.islogin, usercontext.userDetails);

  return (
    <>
    {!usercontext.islogin && <Welcome/>}
    {usercontext.islogin && 
    <ApolloProvider client={client}>
       <div className="app-root">
         <Header/>
         <ClaimShow/>
       </div>
    </ApolloProvider>}
 </>)   
}

export default App
