// src/assignments/dto/update-assignment.dto.ts
import {
  IsDateString,
  IsOptional,
  IsString,
  IsEnum,
  IsInt,
  ValidateIf,
  IsNotEmpty,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { AssignmentStatus } from '../enums/assignment-status.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateAssignmentDto {
  @ApiPropertyOptional({
    example: 101,
    description: 'ID of the book being assigned',
  })
  @IsOptional()
  @IsInt()
  @ValidateIf((o) => o.bookId !== undefined)
  @IsNotEmpty()
  bookId?: number;

  @ApiPropertyOptional({
    example: 202,
    description: 'ID of the user the book is assigned to',
  })
  @IsOptional()
  @IsInt()
  @ValidateIf((o) => o.libraryUserId !== undefined)
  @IsNotEmpty()
  libraryUserId?: number;

  @ApiPropertyOptional({
    example: '2025-05-15T00:00:00Z',
    description: 'Due date for returning the book',
  })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({
    example: '2025-06-01T00:00:00Z',
    description: 'Date the book was returned',
  })
  @IsOptional()
  @IsDateString()
  returnedAt?: string;

  @ApiPropertyOptional({
    enum: AssignmentStatus,
    example: AssignmentStatus.RETURNED,
    description: 'Status of the assignment',
  })
  @IsOptional()
  @IsEnum(AssignmentStatus)
  status?: AssignmentStatus;

  @ApiPropertyOptional({
    example: 'Handle with care',
    description: 'Additional notes regarding the assignment',
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  notes?: string;
}
