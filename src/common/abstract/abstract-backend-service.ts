import axios, { type AxiosInstance } from 'axios';

abstract class AbstractBackendService {

    private readonly _instance: AxiosInstance;

    public constructor() {
        this._instance = axios.create({
            baseURL: __CONFIG__.apiBaseUrl,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
    }

    protected get instance(): AxiosInstance
    {
        return this._instance;
    }
}

export default AbstractBackendService;