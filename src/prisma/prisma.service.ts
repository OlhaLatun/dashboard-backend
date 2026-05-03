import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import {PrismaNeon} from "@prisma/adapter-neon";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect();
    }

    constructor() {
        const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
        super({ adapter});
    }
}