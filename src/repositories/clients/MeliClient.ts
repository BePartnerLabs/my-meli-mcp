export class MeliClient {
    token: string;
    baseURI: string = "https://api.mercadolibre.com";
    constructor(token: string) {
        this.token = token;
    }
    getAuthorizationHeader() {
        return {
            'Authorization': `Bearer ${this.token}`,
        };
    }
    get(path: string, options?: RequestInit){
        return fetch(this.baseURI + path, {
            method: 'GET',
            headers: this.getAuthorizationHeader(),
            ...options,
        });
    }

    post<T>(path: string, body: T, options?: RequestInit){
        return fetch(this.baseURI + path, {
            method: 'POST',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...this.getAuthorizationHeader(),
            },
            ...options,
        });
    }

    put<T>(path: string, body: T, options?: RequestInit){
        return fetch(this.baseURI + path, {
            method: 'PUT',
            body: JSON.stringify(body),
            headers: {
                'Content-Type': 'application/json',
                ...this.getAuthorizationHeader(),
            },
            ...options,
        });
    }

    delete(path: string, options?: RequestInit){
        return fetch(this.baseURI + path, {
            method: 'DELETE',
            ...options,
            headers: this.getAuthorizationHeader(),
        });
    }
}
