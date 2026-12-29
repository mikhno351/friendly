/** @type {AppConfig} */
export default {
    defaultLocale: 'en',
    supportedLocales: ['en'],
    apiBaseUrl: 'https://api.getfriend.ly',
    originalClientUrl: 'https://web.getfriend.ly',
    storageKeys: {
        userSession: 'user-session'
    },
    routes: {
        base: '/',
        community: {
            base: '/',
            details: '/community/{id}'
        }
    }
};
