import AbstractBackendService from '@src/common/abstract/abstract-backend-service';

import type { AxiosResponse } from 'axios';

import type { Session } from '@src/domain/services/session-service';
import type { User } from '@src/domain/services/user/user-service';

interface ListResponse {
    data: Item[];
    nextId: string;
}

export interface Item {
    id: number;
    accessHash: string;
    instant: string; // Время создания публикации в формате ISO 8601 (UTC)
    private: boolean;
    replyPreviews: User[];
    newUnreadId: null; // Временно null
    sharedBy: User[];
    rich: {
        markdown: string;
    };
    owner: User;
    edited: boolean;
}

class CommunityService extends AbstractBackendService {

    private readonly session: Session;

    public constructor(session: Session) {
        super();
        this.session = session;
    }

    public getList(): Promise<AxiosResponse<ListResponse>> {
        if (this.session === null) {
            throw new Error('No session found.');
        }

        return this.instance.get('/community/list', {
            headers: {
                'X-User-Id': this.session.id,
                'X-Token': this.session.token
            }
        });
    }
}

export default CommunityService;