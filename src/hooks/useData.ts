import {useCallback,useEffect,useState} from 'react';
import {api,errorText} from '../services/api';
export function useData<T>(path:string){
 const [data,setData]=useState<T|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true),[version,setVersion]=useState(0);
 const reload=useCallback(()=>setVersion(v=>v+1),[]);
 useEffect(()=>{const controller=new AbortController();setLoading(true);setError('');setData(null);api.get<T>(path,{signal:controller.signal}).then(r=>{if(!controller.signal.aborted)setData(r.data);}).catch(e=>{if(!controller.signal.aborted)setError(errorText(e));}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[path,version]);
 return {data,error,loading,reload};
}
