import {lazy,Suspense} from 'react';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {SiteLayout,Home,Contact} from '../pages/Site';
import {Services,CatalogPage,About,Legal,NotFound} from '../pages/PublicPages';
import {State} from '../components/Shared';
const Login=lazy(()=>import('../pages/Admin').then(m=>({default:m.Login})));
const AdminLayout=lazy(()=>import('../pages/Admin').then(m=>({default:m.AdminLayout})));
const Overview=lazy(()=>import('../pages/Admin').then(m=>({default:m.Overview})));
const Inquiries=lazy(()=>import('../pages/Admin').then(m=>({default:m.Inquiries})));
const CatalogAdmin=lazy(()=>import('../pages/Admin').then(m=>({default:m.CatalogAdmin})));
export default function App(){return <BrowserRouter><Suspense fallback={<State loading error="" retry={()=>{}}/>}><Routes><Route element={<SiteLayout/>}><Route index element={<Home/>}/><Route path="services" element={<Services/>}/><Route path="portfolio" element={<CatalogPage key="projects" kind="projects"/>}/><Route path="about" element={<About/>}/><Route path="contact" element={<Contact/>}/><Route path="privacy-policy" element={<Legal privacy/>}/><Route path="terms-and-conditions" element={<Legal privacy={false}/>}/><Route path="*" element={<NotFound/>}/></Route><Route path="admin/login" element={<Login/>}/><Route path="admin" element={<AdminLayout/>}><Route index element={<Overview/>}/><Route path="inquiries" element={<Inquiries/>}/>{(['services','products','projects'] as const).map(kind=><Route key={kind} path={kind} element={<CatalogAdmin key={kind} kind={kind}/>}/>)}</Route></Routes></Suspense></BrowserRouter>}
