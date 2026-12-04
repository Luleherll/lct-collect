import { describe, expect, it } from 'vitest';
import {
  emptyAccountFields,
  restoreAccountFields,
} from '../src/lib/collection-draft';

describe('automatic account-field drafts', () => {
  it('restores new drafts including blank or zero amounts', () => {
    const splitValues = {
      deposit: { saving: '1,000', fixed: '' },
      withdrawal: { saving: '0', fixed: '250' },
    };
    expect(
      restoreAccountFields({ accountFieldsVersion: 1, splitValues }),
    ).toEqual(splitValues);
  });

  it('migrates the active single-account amounts and ignores dormant split drafts', () => {
    expect(
      restoreAccountFields({
        accountTypes: { deposit: 'saving', withdrawal: 'fixed' },
        values: { deposit: '100', withdrawal: '25' },
        splitValues: {
          deposit: { saving: '999', fixed: '888' },
          withdrawal: { saving: '777', fixed: '666' },
        },
      }),
    ).toEqual({
      deposit: { saving: '100', fixed: '' },
      withdrawal: { saving: '', fixed: '25' },
    });
  });

  it('preserves active Both amounts while ignoring a cleared selector', () => {
    expect(
      restoreAccountFields({
        accountTypes: { deposit: 'both' },
        splitValues: {
          deposit: { saving: '100', fixed: '200' },
          withdrawal: { saving: '30', fixed: '40' },
        },
      }),
    ).toEqual({
      deposit: { saving: '100', fixed: '200' },
      withdrawal: { saving: '', fixed: '' },
    });
  });

  it('initializes missing drafts safely', () => {
    expect(restoreAccountFields({})).toEqual(emptyAccountFields());
  });
});
