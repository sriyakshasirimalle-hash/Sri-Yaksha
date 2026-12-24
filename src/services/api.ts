import axios from 'axios';
import type {Admin} from '../types';
export const api=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'http://localhost:4000/api',timeout:15000});
let token:string|null=null;
export function setToken(value:string|null){token=value; if(value)sessionStorage.setItem('syt_session',value);else sessionStorage.removeItem('syt_session');}
token=sessionStorage.getItem('syt_session');
api.interceptors.request.use(config=>{if(token)config.headers.Authorization='Bearer '+token;return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401 && token){setToken(null);window.dispatchEvent(new Event('syt-logout'));}return Promise.reject(e);});
export const getUser=()=>api.get<Admin>('/auth/me').then(r=>r.data);
export function errorText(error:unknown){if(axios.isAxiosError(error)){const data=error.response?.data;return data?.issues?.map((i:{field:string;message:string})=>i.field+': '+i.message).join(' · ')||data?.error||'Unable to connect. Please try again.';}return 'Something went wrong. Please try again.'}
