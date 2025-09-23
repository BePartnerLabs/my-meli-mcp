import { MeliClient } from './clients/MeliClient';

export class MeliRepository {
    client: MeliClient;
    constructor(token: string) {
        this.client = new MeliClient(token);
    }
    async getCountries() {
        const countries=await this.client.get('/classified_locations/countries');
        const response= await countries.json();
        return response;
    }
}