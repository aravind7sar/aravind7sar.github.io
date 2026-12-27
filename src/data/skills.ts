export type Skill = {
  name: string;
  /** Optional path to a local icon in /public, e.g. "/icons/python.svg". */
  icon?: string;
};

export type SkillGroup = {
  label: string;
  items: Skill[];
};

/**
 * Add your skills here when ready. The Skills section stays hidden while this
 * array is empty and appears automatically once it has groups.
 *
 * Example:
 * export const skills: SkillGroup[] = [
 *   {
 *     label: 'Languages',
 *     items: [{ name: 'Python' }, { name: 'C++' }],
 *   },
 *   {
 *     label: 'Data & ML',
 *     items: [{ name: 'pandas' }, { name: 'scikit-learn' }],
 *   },
 * ];
 */
export const skills: SkillGroup[] = [];
