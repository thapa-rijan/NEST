import { IsInt, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAssignmentDto {
  @ApiProperty({
    description: 'ID of the book being assigned',
    example: 123,
  })
  @IsInt()
  bookId: number;

  @ApiProperty({
    description: 'ID of the library user receiving the book',
    example: 456,
  })
  @IsInt()
  libraryUserId: number;

  @ApiProperty({
    description: 'Due date for returning the book',
    example: '2025-05-01T00:00:00Z',
  })
  @IsDateString()
  dueDate: string;
}
