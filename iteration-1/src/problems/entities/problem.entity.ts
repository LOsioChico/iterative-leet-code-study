import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum ProblemDifficulty {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
}

@Entity('problems')
export class Problem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ProblemDifficulty,
  })
  difficulty: ProblemDifficulty;

  @Column({ type: 'text' })
  starterCode: string;
}
