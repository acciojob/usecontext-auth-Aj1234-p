import { useContext } from 'react';
import {AuthContext} from './App';
function Auth(){
  const {checked,setChecked} = useContext(AuthContext);
    return (
      <>
          {checked && <p>You are now authenticated, you can proceed</p>}
          {!checked && <p>You are not authenticated</p>}
          <input type="checkbox" id="check" onClick={()=>setChecked(true)}/>
          <label htmlFor="check">I'm not a robot</label>
      </>
    )
}

export default Auth;