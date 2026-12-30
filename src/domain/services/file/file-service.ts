class FileService {

    public getFileUrl(id: number, accessHash: string): string {
        return `${__CONFIG__.apiBaseUrl}/files/download/${id}/${accessHash}`;
    }
}

export default FileService;