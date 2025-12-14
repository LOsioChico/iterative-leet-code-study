import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Problem, ProblemDifficulty } from './entities/problem.entity';

@Injectable()
export class ProblemsService {
  constructor(
    @InjectRepository(Problem)
    private readonly problemsRepo: Repository<Problem>,
  ) {
    void this.seedInitialDataIfEmpty();
  }

  async findAll(): Promise<Problem[]> {
    return this.problemsRepo.find();
  }

  async findOne(id: number): Promise<Problem> {
    const problem = await this.problemsRepo.findOneBy({ id });
    if (!problem) {
      throw new NotFoundException(`Problem with ID ${id} not found`);
    }
    return problem;
  }

  async seedInitialDataIfEmpty(): Promise<void> {
    const count = await this.problemsRepo.count();
    if (count > 0) return;
    const sampleProblems: Problem[] = [
      {
        id: 1,
        title: '1. Two Sum',
        description:
          'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        difficulty: ProblemDifficulty.Easy,
        starterCode:
          'function twoSum(nums: number[], target: number): number[] {\n    return [];\n};',
      },
      {
        id: 2,
        title: '2. Add Two Numbers',
        description:
          'You are given two non-empty linked lists representing two non-negative integers. Add the two numbers and return the sum as a linked list.',
        difficulty: ProblemDifficulty.Medium,
        starterCode:
          '/**\n * Definition for singly-linked list.\n * class ListNode {\n *     val: number\n *     next: ListNode | null\n *     constructor(val?: number, next?: ListNode | null) {\n *         this.val = (val===undefined ? 0 : val)\n *         this.next = (next===undefined ? null : next)\n *     }\n * }\n */\n\nfunction addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {\n    return null;\n};',
      },
      {
        id: 3,
        title: '3. Longest Substring Without Repeating Characters',
        description:
          'Given a string s, find the length of the longest substring without repeating characters.',
        difficulty: ProblemDifficulty.Medium,
        starterCode:
          'function lengthOfLongestSubstring(s: string): number {\n    return 0;\n};',
      },
      {
        id: 4,
        title: '4. Median of Two Sorted Arrays',
        description:
          'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.',
        difficulty: ProblemDifficulty.Hard,
        starterCode:
          'function findMedianSortedArrays(nums1: number[], nums2: number[]): number {\n    return 0;\n};',
      },
    ];
    await this.problemsRepo.save(sampleProblems);
  }
}
