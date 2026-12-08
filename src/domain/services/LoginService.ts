import type { AxiosResponse } from 'axios';

import AbstractBackendService from '../../common/abstract/AbstractBackendService';

class LoginService extends AbstractBackendService {

    public sendRequest(data: FormData): Promise<AxiosResponse<string>> {
        return this.instance.post<string>('/auth/email', data);
    }
}

export default LoginService;