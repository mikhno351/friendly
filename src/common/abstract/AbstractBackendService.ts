import * as axios from 'axios';

abstract class AbstractBackendService {

    protected instance = axios.create({
        baseURL: __CONFIG__.apiBaseUrl,
        headers: {
            'Accept': 'application/json',
            'X-Locale': 'en'
        }
    });
}

export default AbstractBackendService;