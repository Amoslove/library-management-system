import {
  Injectable,
  ConflictException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException("End time must be after start time");
    }

    const space = await this.prisma.space.upsert({
      where: { name: dto.spaceName },
      update: {},
      create: { name: dto.spaceName },
    });

    const date = new Date(dto.date);

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: space.id,
        date,
        status: { not: "CANCELLED" },
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
      },
    });

    if (conflict) {
      throw new ConflictException("This space is already booked for that time");
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: space.id,
        date,
        startTime: dto.startTime,
        endTime: dto.endTime,
      },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, space: true },
    });
  }
}
