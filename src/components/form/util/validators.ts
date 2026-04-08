// const VALIDATOR_TYPE_REQUIRE = 'REQUIRE';
// const VALIDATOR_TYPE_MINLENGTH = 'MINLENGTH';
// const VALIDATOR_TYPE_MAXLENGTH = 'MAXLENGTH';
// const VALIDATOR_TYPE_MIN = 'MIN';
// const VALIDATOR_TYPE_MAX = 'MAX';
// const VALIDATOR_TYPE_EMAIL = 'EMAIL';
// const VALIDATOR_TYPE_FILE = 'FILE';

// export const VALIDATOR_REQUIRE = () => ({ type: VALIDATOR_TYPE_REQUIRE });
// export const VALIDATOR_FILE = () => ({ type: VALIDATOR_TYPE_FILE });
// export const VALIDATOR_MINLENGTH = val => ({
//   type: VALIDATOR_TYPE_MINLENGTH,
//   val: val
// });
// export const VALIDATOR_MAXLENGTH = val => ({
//   type: VALIDATOR_TYPE_MAXLENGTH,
//   val: val
// });
// export const VALIDATOR_MIN = val => ({ type: VALIDATOR_TYPE_MIN, val: val });
// export const VALIDATOR_MAX = val => ({ type: VALIDATOR_TYPE_MAX, val: val });
// export const VALIDATOR_EMAIL = () => ({ type: VALIDATOR_TYPE_EMAIL });

// export const validate = (value, validators) => {
//   let isValid = true;
//   for (const validator of validators) {
//     if (validator.type === VALIDATOR_TYPE_REQUIRE) {
//       isValid = isValid && value.trim().length > 0;
//     }
//     if (validator.type === VALIDATOR_TYPE_MINLENGTH) {
//       isValid = isValid && value.trim().length >= validator.val;
//     }
//     if (validator.type === VALIDATOR_TYPE_MAXLENGTH) {
//       isValid = isValid && value.trim().length <= validator.val;
//     }
//     if (validator.type === VALIDATOR_TYPE_MIN) {
//       isValid = isValid && +value >= validator.val;
//     }
//     if (validator.type === VALIDATOR_TYPE_MAX) {
//       isValid = isValid && +value <= validator.val;
//     }
//     if (validator.type === VALIDATOR_TYPE_EMAIL) {
//       isValid = isValid && /^\S+@\S+\.\S+$/.test(value);
//     }
//   }
//   return isValid;
// };

// validators.ts
// ─── Types ────────────────────────────────────────────────────────────────────
// ─── Types (Single Source of Truth) ───────────────────────────────────────────

// ─── Validator Types & Constants ──────────────────────────────────────────────

export const VALIDATOR_TYPE_REQUIRED = 'REQUIRED';
export const VALIDATOR_TYPE_MINLENGTH = 'MINLENGTH';
export const VALIDATOR_TYPE_MAXLENGTH = 'MAXLENGTH';
export const VALIDATOR_TYPE_MIN = 'MIN';
export const VALIDATOR_TYPE_MAX = 'MAX';
export const VALIDATOR_TYPE_EMAIL = 'EMAIL';
export const VALIDATOR_TYPE_FILE = 'FILE';
export const VALIDATOR_TYPE_REGEX = 'REGEX';

export type Validator =
  | { type: typeof VALIDATOR_TYPE_REQUIRED }
  | { type: typeof VALIDATOR_TYPE_FILE }
  | { type: typeof VALIDATOR_TYPE_MINLENGTH; value: number }
  | { type: typeof VALIDATOR_TYPE_MAXLENGTH; value: number }
  | { type: typeof VALIDATOR_TYPE_MIN; value: number }
  | { type: typeof VALIDATOR_TYPE_MAX; value: number }
  | { type: typeof VALIDATOR_TYPE_EMAIL }
  | { type: typeof VALIDATOR_TYPE_REGEX; value: RegExp };

// ─── Validator Creators (Factory Functions) ───────────────────────────────────

export const VALIDATOR_REQUIRE = (): Validator => ({
  type: VALIDATOR_TYPE_REQUIRED,
});

export const VALIDATOR_FILE = (): Validator => ({
  type: VALIDATOR_TYPE_FILE,
});

export const VALIDATOR_MINLENGTH = (val: number): Validator => ({
  type: VALIDATOR_TYPE_MINLENGTH,
  value: val,
});

export const VALIDATOR_MAXLENGTH = (val: number): Validator => ({
  type: VALIDATOR_TYPE_MAXLENGTH,
  value: val,
});

export const VALIDATOR_MIN = (val: number): Validator => ({
  type: VALIDATOR_TYPE_MIN,
  value: val,
});

export const VALIDATOR_MAX = (val: number): Validator => ({
  type: VALIDATOR_TYPE_MAX,
  value: val,
});

export const VALIDATOR_EMAIL = (): Validator => ({
  type: VALIDATOR_TYPE_EMAIL,
});

export const VALIDATOR_REGEX = (re: RegExp): Validator => ({
  type: VALIDATOR_TYPE_REGEX,
  value: re,
});

// ─── Validation Engine ────────────────────────────────────────────────────────

export const validate = (
  value: string,
  validators: Validator[]
): boolean => {
  let isValid = true;

  for (const validator of validators) {
    if (validator.type === VALIDATOR_TYPE_REQUIRED) {
      isValid = isValid && value.trim().length > 0;
    }
    if (validator.type === VALIDATOR_TYPE_MINLENGTH) {
      isValid = isValid && value.trim().length >= validator.value;
    }
    if (validator.type === VALIDATOR_TYPE_MAXLENGTH) {
      isValid = isValid && value.trim().length <= validator.value;
    }
    if (validator.type === VALIDATOR_TYPE_MIN) {
      isValid = isValid && +value >= validator.value;
    }
    if (validator.type === VALIDATOR_TYPE_MAX) {
      isValid = isValid && +value <= validator.value;
    }
    if (validator.type === VALIDATOR_TYPE_EMAIL) {
      isValid = isValid && /^\S+@\S+\.\S+$/.test(value);
    }
    if (validator.type === VALIDATOR_TYPE_FILE) {
      isValid = isValid && value.length > 0;
    }
    if (validator.type === VALIDATOR_TYPE_REGEX) {
      isValid = isValid && validator.value.test(value);
    }
  }

  return isValid;
};