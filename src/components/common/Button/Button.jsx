import styles from "./Button.module.css";

const variantClassNames = {
  primary: styles.primary,
  secondary: styles.secondary,
  danger: styles.danger,
};

export default function Button({
  children,
  icon: Icon,
  isLoading = false,
  type = "button",
  variant = "primary",
  disabled = false,
  ...props
}) {
  const className = `${styles.button} ${variantClassNames[variant] ?? styles.primary}`;

  return (
    <button className={className} type={type} disabled={disabled || isLoading} aria-busy={isLoading} {...props}>
      {Icon ? <Icon size={16} strokeWidth={2.2} /> : null}
      <span>{isLoading ? "Loading" : children}</span>
    </button>
  );
}
