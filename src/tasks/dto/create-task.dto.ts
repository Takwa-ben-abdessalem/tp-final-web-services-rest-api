import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({ example: 'Réviser NestJS', description: 'Titre de la task' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: '2026-07-05T10:00:00.000Z',
    description: 'Date de début au format ISO 8601',
  })
  @IsDateString()
  startedAt: string;

  @ApiProperty({ example: false, description: 'Indique si la task est terminée' })
  @IsBoolean()
  isCompleted: boolean;
}
