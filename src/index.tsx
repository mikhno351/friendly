import 'material/styles/base';

import '@src/index.scss';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';

import '@src/bootstrap/i18n';

import router from '@src/app/instance/router';

import { applyScheme } from 'material/theme';
import { createSchemeByName } from 'material/theme/variants';

applyScheme(createSchemeByName('#028cfd', {
    variant: 'vibrant',
    mode: 'dark',
    contrast: 0.5,
}));

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
);
