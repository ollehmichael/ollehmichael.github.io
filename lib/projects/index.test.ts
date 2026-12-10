import { describe, expect, it } from 'vitest';
import { projectKind, Projects } from '@/lib/projects';
import { PersonalProjects } from '@/lib/projects/personal';
import { WorkProjects } from '@/lib/projects/work';

describe('Projects', () => {
  it('lists the work projects, then the personal ones', () => {
    expect(Projects).toHaveLength(
      WorkProjects.length + PersonalProjects.length
    );
    expect(Projects[0].id).toBe(WorkProjects[0].id);
    expect(Projects[WorkProjects.length].id).toBe(PersonalProjects[0].id);
  });
});

describe('projectKind', () => {
  it('is work for a project from the work list', () => {
    expect(WorkProjects.map(projectKind)).toEqual(
      WorkProjects.map(() => 'work')
    );
  });

  it('is personal for a project from the personal list', () => {
    expect(PersonalProjects.map(projectKind)).toEqual(
      PersonalProjects.map(() => 'personal')
    );
  });
});
