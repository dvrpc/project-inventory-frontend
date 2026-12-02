const ACTIVE_BORDER = 'var(--primary)';
const ACTIVE_BORDER_HOVER = 'var(--primary-hover)';
const INACTIVE_BORDER = 'var(--border-color)';
const SURFACE = 'var(--surface)';
const SURFACE_MUTED = 'var(--surface-muted)';
const PRIMARY_SOFT = 'var(--primary-soft)';
const PRIMARY = 'var(--primary)';
const PRIMARY_HOVER = 'var(--primary-hover)';
const TEXT_MUTED = 'var(--muted)';
const FOREGROUND = 'var(--foreground)';

const sharedMenuStyles = {
  menu: (base: any) => ({
    ...base,
    backgroundColor: SURFACE,
    border: `1px solid ${INACTIVE_BORDER}`,
    maxHeight: 'none',
  }),
  menuList: (base: any) => ({
    ...base,
    maxHeight: '300px',
    paddingTop: 4,
    paddingBottom: 4,
  }),
  option: (base: any, state: any) => ({
    ...base,
    cursor: state?.isDisabled ? 'not-allowed' : 'pointer',
    backgroundColor: state?.isSelected
      ? PRIMARY_SOFT
      : state?.isFocused
        ? SURFACE_MUTED
        : 'transparent',
    color: state?.isDisabled
      ? TEXT_MUTED
      : state?.isSelected
        ? PRIMARY_HOVER
        : FOREGROUND,
    ':active': {
      ...base[':active'],
      backgroundColor: PRIMARY_SOFT,
    },
  }),
  noOptionsMessage: (base: any) => ({
    ...base,
    color: TEXT_MUTED,
  }),
  loadingMessage: (base: any) => ({
    ...base,
    color: TEXT_MUTED,
  }),
  groupHeading: (base: any) => ({
    ...base,
    color: TEXT_MUTED,
  }),
};

export const filterCustomStyles = {
  ...sharedMenuStyles,
  control: (base: any, state: any) => {
    const isActive =
      Boolean(state?.hasValue) ||
      Boolean((state?.selectProps as any)?.hasActiveSelection);
    return {
      ...base,
      borderRadius: '19px',
      borderColor: isActive ? ACTIVE_BORDER : INACTIVE_BORDER,
      borderWidth: isActive ? '2px' : '1px',
      backgroundColor: SURFACE,
      boxShadow: base.boxShadow,
      cursor: state?.isDisabled ? 'not-allowed' : 'pointer',
      minHeight: '2.5rem',
      maxHeight: state.menuIsOpen ? 'none' : '2.5rem',
      overflow: state.menuIsOpen ? 'visible' : 'hidden',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      '&:hover': {
        borderColor: isActive ? ACTIVE_BORDER_HOVER : ACTIVE_BORDER,
        backgroundColor: isActive ? PRIMARY_SOFT : SURFACE_MUTED,
        cursor: state?.isDisabled ? 'not-allowed' : 'pointer',
      },
    };
  },
  valueContainer: (base: any, state: any) => ({
    ...base,
    flexWrap: state.selectProps.menuIsOpen ? 'wrap' : 'nowrap',
    overflow: state.selectProps.menuIsOpen ? 'visible' : 'hidden',
  }),
  input: (base: any) => ({
    ...base,
    marginLeft: '8px',
    color: FOREGROUND,
  }),
  placeholder: (base: any) => ({
    ...base,
    marginLeft: '8px',
    color: TEXT_MUTED,
  }),
  singleValue: (base: any, state: any) => ({
    ...base,
    marginLeft: '8px',
    color:
      Boolean(state?.hasValue) ||
      Boolean((state?.selectProps as any)?.hasActiveSelection)
        ? PRIMARY_HOVER
        : base.color,
  }),
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: PRIMARY_SOFT,
    color: PRIMARY,
  }),
  multiValueLabel: (base: any) => ({
    ...base,
    color: PRIMARY,
  }),
  multiValueRemove: (base: any) => ({
    ...base,
    color: PRIMARY,
    ':hover': {
      ...base[':hover'],
      backgroundColor: PRIMARY,
      color: SURFACE,
    },
  }),
  dropdownIndicator: (base: any, state: any) => {
    const isActive =
      Boolean(state?.hasValue) ||
      Boolean((state?.selectProps as any)?.hasActiveSelection);
    return {
      ...base,
      color: isActive ? PRIMARY : TEXT_MUTED,
      ':hover': {
        ...base[':hover'],
        color: isActive ? PRIMARY_HOVER : FOREGROUND,
      },
    };
  },
  clearIndicator: (base: any, state: any) => {
    const isActive =
      Boolean(state?.hasValue) ||
      Boolean((state?.selectProps as any)?.hasActiveSelection);
    return {
      ...base,
      color: isActive ? PRIMARY : TEXT_MUTED,
      ':hover': {
        ...base[':hover'],
        color: isActive ? PRIMARY_HOVER : FOREGROUND,
      },
    };
  },
  indicatorSeparator: (base: any, state: any) => {
    const isActive =
      Boolean(state?.hasValue) ||
      Boolean((state?.selectProps as any)?.hasActiveSelection);
    return {
      ...base,
      backgroundColor: isActive ? PRIMARY : INACTIVE_BORDER,
    };
  },
};

export const defaultCustomStyles = {
  ...sharedMenuStyles,
  control: (base: any) => ({
    ...base,
    borderRadius: '19px',
    borderColor: INACTIVE_BORDER,
    backgroundColor: SURFACE,
    '&:hover': {
      borderColor: INACTIVE_BORDER,
    },
  }),
  input: (base: any) => ({
    ...base,
    marginLeft: '8px',
    color: FOREGROUND,
  }),
  placeholder: (base: any) => ({
    ...base,
    marginLeft: '8px',
    color: TEXT_MUTED,
  }),
  singleValue: (base: any) => ({
    ...base,
    marginLeft: '8px',
    color: FOREGROUND,
  }),
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: PRIMARY_SOFT,
    color: PRIMARY,
  }),
  multiValueLabel: (base: any) => ({
    ...base,
    color: PRIMARY,
  }),
  multiValueRemove: (base: any) => ({
    ...base,
    color: PRIMARY,
    ':hover': {
      ...base[':hover'],
      backgroundColor: PRIMARY,
      color: SURFACE,
    },
  }),
};
