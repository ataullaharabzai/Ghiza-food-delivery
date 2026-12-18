function Button ({ children, variant = "default" }) {
  const styles =
    variant === "primary"
      ? "w-full rounded-full bg-(--primary) py-2.5 text-white font-semibold"
      : "h-[45px] w-full rounded-sm border border-(--border) bg-(--surface) text-(--text)";

  return (
    <button type="button" className={`${styles} text-[13px]`}>
      {children}
    </button>
  );
};

export default Button;
