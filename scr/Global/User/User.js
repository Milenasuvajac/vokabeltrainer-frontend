import React, {useContext, useState} from 'react';

const UserContext = React.createContext();

function UserProvider({children}) {
  const [user, setUser] = useState(null);

  const signout = async () => {
    setUser(null);
    console.log(user);
  };

  return (
    <UserContext.Provider value={{user, setUser, signout}}>
      {children}
    </UserContext.Provider>
  );
}

export {UserContext, UserProvider};
