import type { AccountType, LineType } from './models';

export const emptyAccountFields = () => ({
  deposit: { saving: '', fixed: '' },
  withdrawal: { saving: '', fixed: '' },
});

type Draft = {
  accountFieldsVersion?: number;
  values?: Partial<Record<LineType, string>>;
  accountTypes?: Partial<Record<LineType, AccountType | 'both'>>;
  splitValues?: ReturnType<typeof emptyAccountFields>;
};

// Restore only amounts that were active in the old selector-based form.
export function restoreAccountFields(draft: Draft) {
  const fields = emptyAccountFields();
  for (const type of ['deposit', 'withdrawal'] as const) {
    const mode = draft.accountTypes?.[type];
    if (draft.accountFieldsVersion === 1 || mode === 'both') {
      fields[type] = {
        saving: draft.splitValues?.[type]?.saving ?? '',
        fixed: draft.splitValues?.[type]?.fixed ?? '',
      };
    } else if (mode === 'saving' || mode === 'fixed') {
      fields[type][mode] = draft.values?.[type] ?? '';
    }
  }
  return fields;
}
