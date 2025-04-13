// src/assignments/assignments.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateAssignmentDto } from './dto/create-assignments.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';

@Injectable()
export class AssignmentsService {
  constructor(private prisma: PrismaService) {}

  async create(createAssignmentDto: CreateAssignmentDto) {
    // Check if book and user exist
    const book = await this.prisma.book.findUnique({
      where: { id: createAssignmentDto.bookId },
    });
    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: createAssignmentDto.libraryUserId },
    });
    if (!user) {
      throw new NotFoundException('LibraryUser not found');
    }

    return this.prisma.bookAssignment.create({
      data: {
        bookId: createAssignmentDto.bookId,
        libraryUserId: createAssignmentDto.libraryUserId,
        dueDate: new Date(createAssignmentDto.dueDate),
      },
      include: {
        book: true,
        libraryUser: true,
      },
    });
  }

  async findAll() {
    return this.prisma.bookAssignment.findMany({
      include: {
        book: true,
        libraryUser: true,
      },
    });
  }

  async findOne(id: number) {
    const assignment = await this.prisma.bookAssignment.findUnique({
      where: { id },
      include: {
        book: true,
        libraryUser: true,
      },
    });

    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }

    return assignment;
  }

  async update(id: number, updateAssignmentDto: UpdateAssignmentDto) {
    const assignment = await this.findOne(id);
    console.log(assignment);
    return this.prisma.bookAssignment.update({
      where: { id },
      data: {
        returnedAt: updateAssignmentDto.returnedAt
          ? new Date(updateAssignmentDto.returnedAt)
          : undefined,
        status: updateAssignmentDto.status,
      },
      include: {
        book: true,
        libraryUser: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Check if exists

    return this.prisma.bookAssignment.delete({
      where: { id },
    });
  }

  async findByLibraryUser(libraryUserId: number) {
    return this.prisma.bookAssignment.findMany({
      where: { libraryUserId },
      include: {
        book: true,
      },
    });
  }

  async findByBook(bookId: number) {
    return this.prisma.bookAssignment.findMany({
      where: { bookId },
      include: {
        libraryUser: true,
      },
    });
  }
}
