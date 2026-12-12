import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { UpdateBorrowRequestDto } from "./dto/update-borrow-request.dto";

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const dueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId, dueDate },
        }),
      ),
    );
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { user: true, book: true },
    });
  }

  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException("Borrow request not found");
    }

    let fineAmount = request.fineAmount;

    if (dto.status === "RETURNED" && dto.returnDate && request.dueDate) {
      const lateDays = Math.max(
        0,
        Math.ceil(
          (new Date(dto.returnDate).getTime() - request.dueDate.getTime()) /
            (1000 * 60 * 60 * 24),
        ),
      );

      fineAmount = lateDays * 100;
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        returnDate: dto.returnDate ? new Date(dto.returnDate) : undefined,
        fineAmount,
      },
    });
  }
}
