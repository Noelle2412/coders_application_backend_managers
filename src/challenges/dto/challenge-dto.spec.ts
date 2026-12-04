import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateChallengeDto } from './create-challenge.dto.js';
import { UpdateChallengeDto } from './update-challenge.dto.js';

const validChallenge = {
  title: 'Two Sum',
  category: 'Arrays',
  description: 'Find two numbers',
  level: 'Easy',
  code: {
    function_name: 'twoSum',
    code_text: [
      { language: 'js', text: 'function twoSum(nums) {}' },
      { language: 'py', text: 'def two_sum(nums):\n    pass' },
    ],
    inputs: [{ name: 'nums', type: 'string' }],
  },
  tests: [{ weight: 1, inputs: [{ name: 'nums', value: [1, 2] }], output: 3 }],
};

const check = (cls: any, plain: unknown) =>
  validate(plainToInstance(cls, plain), {
    whitelist: true,
    forbidNonWhitelisted: false,
  });

describe('CreateChallengeDto', () => {
  it('accepts a complete challenge (all schema fields)', async () => {
    expect(await check(CreateChallengeDto, validChallenge)).toHaveLength(0);
  });

  it('keeps category, level, code and tests when whitelisting', async () => {
    const dto: any = plainToInstance(CreateChallengeDto, validChallenge);
    await validate(dto, { whitelist: true });
    expect(dto.category).toBe('Arrays');
    expect(dto.level).toBe('Easy');
    expect(dto.code.code_text).toHaveLength(2);
    expect(dto.tests[0].inputs[0].value).toEqual([1, 2]);
  });

  it('rejects an unknown level and a missing code block', async () => {
    const errors = await check(CreateChallengeDto, {
      ...validChallenge,
      level: 'easy',
      code: undefined,
    });
    expect(errors.map((e) => e.property).sort()).toEqual(['code', 'level']);
  });

  it('rejects a challenge without test cases', async () => {
    const errors = await check(CreateChallengeDto, {
      ...validChallenge,
      tests: [],
    });
    expect(errors.map((e) => e.property)).toContain('tests');
  });
});

describe('UpdateChallengeDto', () => {
  it('accepts a partial update', async () => {
    expect(await check(UpdateChallengeDto, { title: 'New title' })).toHaveLength(0);
  });

  it('still validates the fields that are sent', async () => {
    const errors = await check(UpdateChallengeDto, { level: 'Impossible' });
    expect(errors.map((e) => e.property)).toEqual(['level']);
  });
});
