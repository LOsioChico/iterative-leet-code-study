import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission, SubmissionStatus } from './entities/submission.entity';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { ProblemsService } from '../problems/problems.service';

@Injectable()
export class SubmissionsService {
  constructor(
    @InjectRepository(Submission)
    private readonly submissionsRepo: Repository<Submission>,
    private readonly problemsService: ProblemsService,
  ) {}

  async findAll(): Promise<Submission[]> {
    return this.submissionsRepo.find();
  }

  async findOne(id: number): Promise<Submission> {
    const submission = await this.submissionsRepo.findOneBy({ id });
    if (!submission) {
      throw new NotFoundException(`Submission with ID ${id} not found`);
    }
    return submission;
  }

  async create(createSubmissionDto: CreateSubmissionDto): Promise<Submission> {
    // Validate that the problem exists
    try {
      await this.problemsService.findOne(createSubmissionDto.problemId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new BadRequestException(
          `Problem with ID ${createSubmissionDto.problemId} not found`,
        );
      }
      throw error;
    }

    // Create submission immediately
    const toCreate = this.submissionsRepo.create({
      problem: { id: createSubmissionDto.problemId },
      code: createSubmissionDto.code,
      result: 'Evaluation in progress...',
    });
    const createdSubmission = await this.submissionsRepo.save(toCreate);

    // Start evaluation asynchronously
    await this.evaluateSubmission(
      createdSubmission.id,
      createSubmissionDto.code,
    );

    return createdSubmission;
  }

  private async evaluateSubmission(
    submissionId: number,
    code: string,
  ): Promise<void> {
    try {
      // Simulate code evaluation time (compilation, test execution, etc.)
      const status = await this.evaluateCode(code);
      const result =
        status === SubmissionStatus.Accepted
          ? 'All test cases passed!'
          : 'Some test cases failed. Please review your solution.';

      await this.submissionsRepo.update(submissionId, {
        status,
        result,
      });
    } catch {
      await this.submissionsRepo.update(submissionId, {
        status: SubmissionStatus.Error,
        result: 'An error occurred during evaluation.',
      });
    }
  }

  private async evaluateCode(code: string): Promise<SubmissionStatus> {
    // Add simulated delay for evaluating code
    const randomDelay = Math.floor(Math.random() * 2000) + 1000;
    await new Promise((resolve) => setTimeout(resolve, randomDelay));

    // Simulate code evaluation time (compilation, test execution, etc.)
    if (!code || code.trim().length === 0) {
      return SubmissionStatus.Error;
    }
    // Simple mock: 70% chance of acceptance for demonstration
    return Math.random() > 0.3
      ? SubmissionStatus.Accepted
      : SubmissionStatus.Rejected;
  }
}
