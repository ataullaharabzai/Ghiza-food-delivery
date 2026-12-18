function Input({ placeholder, type, value, onChange, className, icon:Icon }) {
  return (
    <div className={`flex justify-center items-center gap-4 bg-(--surface) px-5 py-3 rounded-md shadow shadow-gray-200 ${className}`}>
      <Icon size='19' />
      <input
      className={`w-full outline-hidden`}
        type={type}
        placeholder={placeholder}
        value={value}
        onCanPlay={onChange}
      />
    </div>
  );
}

export default Input;
