type Option<T> = {
  value: T;
  label: string;
};

type RadioGroupFieldProps<T> = {
  label: string;
  name: string;
  selectedValue: T;
  onChange: (value: T) => void;
  options: Option<T>[];
};

function RadioGroupField<T>({
  label,
  name,
  selectedValue,
  onChange,
  options,
}: RadioGroupFieldProps<T>) {
  return (
    <fieldset>
      <legend className="font-semibold mb-2">{label}</legend>
      {options.map((option) => (
        <label key={String(option.value)} className="block">
          <input
            type="radio"
            name={name}
            value={String(option.value)}
            checked={selectedValue === option.value}
            onChange={() => onChange(option.value)}
            className="mr-2 cursor-pointer"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export default RadioGroupField;
