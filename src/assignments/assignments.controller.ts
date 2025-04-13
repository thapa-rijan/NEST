import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { AssignmentsService } from './assignments.service';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { CreateAssignmentDto } from './dto/create-assignments.dto';
import { JwtAuthGuard } from 'src/auth/juth-auth.guard';

@ApiTags('assignments')
@ApiBearerAuth('Authorization')
@Controller('assignments')
@UseGuards(JwtAuthGuard)
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new assignment' })
  @ApiCreatedResponse({ description: 'Assignment created' })
  @ApiBadRequestResponse({ description: 'Invalid input' })
  create(@Body() createAssignmentDto: CreateAssignmentDto) {
    return this.assignmentsService.create(createAssignmentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all assignments' })
  @ApiOkResponse({ description: 'List of assignments' })
  findAll() {
    return this.assignmentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an assignment by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Assignment found' })
  @ApiNotFoundResponse({ description: 'Assignment not found' })
  findOne(@Param('id') id: string) {
    return this.assignmentsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an assignment' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Assignment updated' })
  update(
    @Param('id') id: string,
    @Body() updateAssignmentDto: UpdateAssignmentDto,
  ) {
    return this.assignmentsService.update(+id, updateAssignmentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an assignment' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Assignment deleted' })
  remove(@Param('id') id: string) {
    return this.assignmentsService.remove(+id);
  }

  @Get('library-user/:libraryUserId')
  @ApiOperation({ summary: 'Get assignments by Library User ID' })
  @ApiParam({ name: 'libraryUserId', type: Number })
  @ApiOkResponse({ description: 'Assignments for user' })
  findByLibraryUser(@Param('libraryUserId') libraryUserId: string) {
    return this.assignmentsService.findByLibraryUser(+libraryUserId);
  }

  @Get('book/:bookId')
  @ApiOperation({ summary: 'Get assignments by Book ID' })
  @ApiParam({ name: 'bookId', type: Number })
  @ApiOkResponse({ description: 'Assignments for book' })
  findByBook(@Param('bookId') bookId: string) {
    return this.assignmentsService.findByBook(+bookId);
  }
}
