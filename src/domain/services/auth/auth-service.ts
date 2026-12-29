import type { AxiosResponse } from 'axios';

import AbstractBackendService from '@src/common/abstract/abstract-backend-service';

import type { Session } from '@src/domain/services/session-service';

interface EmailRequest {
    email: string;
}

interface CodeRequest {
    email: string;
    code: number;
}

class AuthService extends AbstractBackendService {

    public async sendEmailRequest(data: EmailRequest): Promise<AxiosResponse<string>> {
        return this.instance.post<string>('/auth/email', data, {
            headers: {
                'X-Locale': __CONFIG__.defaultLocale
            }
        });
    }

    /**
     * @see Прежде чем использовать эту функцию, воспользуйтесь `sendEmailRequest`
     */
    public async sendCodeRequest(data: CodeRequest): Promise<AxiosResponse<Session>> {
        return this.instance.post<Session>('/auth/login', data, {
            headers: {
                'X-Locale': __CONFIG__.defaultLocale
            }
        });
    }
}

export default AuthService;