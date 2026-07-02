import { NotFoundError } from "../../shared/errors/NotFoundError.js";

import { AdminRepository } from "./admin.repository.js";

export class AdminService {
    constructor(
        private readonly repository = new AdminRepository(),
    ) { }

    async getAdminByEmail(email: string) {
        const admin = await this.repository.findByEmail(email);

        if (!admin) {
            throw new NotFoundError("Admin");
        }

        return admin;
    }

    async getAdminById(id: number) {
        const admin = await this.repository.findById(id);

        if (!admin) {
            throw new NotFoundError("Admin");
        }

        return admin;
    }
}