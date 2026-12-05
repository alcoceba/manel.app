import './index.scss';

import BaseTemplate from './templates/Base/Base.tsx';
import Home from './pages/Home/Home.tsx';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BaseTemplate>
      <Home />
    </BaseTemplate>
  </StrictMode>,
);
