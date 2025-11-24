export const numericColumnTransformer = {
  to(value?: number | null): number | null {
    if (value === undefined || value === null) {
      return null;
    }

    return Number(value);
  },
  from(value?: string | null): number | null {
    if (value === undefined || value === null) {
      return null;
    }

    return Number(value);
  },
};
