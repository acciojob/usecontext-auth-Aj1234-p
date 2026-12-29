import { createContext, useState } from "react";
import Auth from './Auth';
export const AuthContext = createContext(false);
function App(){
     const [checked,setChecked] = useState(false);
     return(
      <>
         <h1>Click on the checkbox to get authenticated</h1>
          <AuthContext.Provider value={{checked,setChecked}}>
              <Auth></Auth>
          </AuthContext.Provider>
      </>
     )
}

export default App;