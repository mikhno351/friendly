import type { AxiosResponse } from 'axios';

import AbstractBackendService from '../../../common/abstract/AbstractBackendService';

export interface Session {
    id: number;
    token: string;
    accessHash: string;
}

interface EmailRequest {
    email: string;
}

interface CodeRequest {
    email: string;
    code: number;
}

class AuthService extends AbstractBackendService {

    public sendEmailRequest(data: EmailRequest): Promise<AxiosResponse<string>> {
        return this.instance.post<string>('/auth/email', data, {
            headers: {
                'X-Locale': __CONFIG__.defaultLocale
            }
        });
    }

    /**
     * @see Прежде чем использовать эту функцию, воспользуйтесь `sendEmailRequest`
     */
    public sendCodeRequest(data: CodeRequest): Promise<AxiosResponse<Session>> {
        return this.instance.post<Session>('/auth/login', data, {
            headers: {
                'X-Locale': __CONFIG__.defaultLocale
            }
        });
    }
}

export default AuthService;