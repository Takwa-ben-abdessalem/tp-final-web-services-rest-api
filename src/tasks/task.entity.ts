import { ApiProperty } from '@nestjs/swagger';

export class Task {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Réviser NestJS' })
  title: string;

  @ApiProperty({ example: '2026-07-05T10:00:00.000Z' })
  startedAt: Date;

  @ApiProperty({ example: false })
  isCompleted: boolean;
}
