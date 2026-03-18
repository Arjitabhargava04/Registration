import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PendingRegistration, RegistrationStatus } from "../entities/pending-registration.entity";
import { Address } from "../interfaces/address.interface";

export interface CreateRegistrationDto {
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    specialization?: string;
    practitionerType?: string;
    addresses: Address[];
}

@Injectable()
export class RegistrationService {
    constructor(
        @InjectRepository(PendingRegistration)
        private registrationRepository: Repository<PendingRegistration>,
    ) { }

    async create(dto: CreateRegistrationDto): Promise<PendingRegistration> {
        const registration = this.registrationRepository.create({
            firstName: dto.firstName,
            middleName: dto.middleName,
            lastName: dto.lastName,
            email: dto.email,
            phoneNumber: dto.phoneNumber,
            specialization: dto.specialization,
            practitionerType: dto.practitionerType,
            addresses: dto.addresses,
            status: RegistrationStatus.PENDING,
        });
        return await this.registrationRepository.save(registration);
    }
}
