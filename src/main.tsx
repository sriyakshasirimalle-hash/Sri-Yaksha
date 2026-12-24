import {createRoot} from 'react-dom/client';
import App from './routes/App';
import './styles.css';
import './editorial.css';
import './night.css';
import './cinematic.css';
import './site.css';
createRoot(document.getElementById('root')!).render(<App/>);
