import { BaseRepository } from "../../shared/utils/BaseRepository.js";

import { Admin } from "./admin.types.js";

export class AdminRepository extends BaseRepository {
    async findByEmail(email: string): Promise<Admin | null> {
        return this.queryOne<Admin>(
            `
            SELECT *
            FROM admins
            WHERE email = $1
            `,
            [email],
        );
    }

    async findById(id: number): Promise<Admin | null> {
        return this.queryOne<Admin>(
            `
            SELECT *
            FROM admins
            WHERE id = $1
            `,
            [id],
        );
    }
}