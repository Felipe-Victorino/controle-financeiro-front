import BaseService from "@/services/BaseService.ts";
import type {WalletValues} from "@/types/Wallets/WalletType.ts";
import type {WalletResponseValues} from "@/types/ServerResponseDTO.ts";


export class WalletService extends BaseService {
    static #instance: WalletService;

    private constructor() {
        super('/wallets');
    }

    public static get instance() {
        if (!WalletService.#instance) {
            this.#instance = new WalletService();
        }

        return this.#instance;
    }

    async list() {
        return this.get<WalletResponseValues[]>();
    }

    async create(data: WalletValues) {
        return this.post(data);
    }

    async update(id: string, data: WalletValues) {
        return this.put(id, data);
    }

    async remove(id: string) {
        return this.delete(id);
    }


}