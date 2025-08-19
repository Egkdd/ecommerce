import { useState, useEffect } from "react";

type NumberRange = { min: number; max: number };

type NumberRangeFieldProps = {
  label: string;
  min: number;
  max: number;
  value: NumberRange;
  onChange: (range: NumberRange) => void;
};

const NumberInput: React.FC<{
  value: number | "";
  onChange: (value: number | "") => void;
  min: number;
  max: number;
}> = ({ value, onChange, min, max }) => (
  <input
    type="number"
    min={min}
    max={max}
    className="w-1/2 border border-[#8CA193] rounded p-2 bg-white"
    value={value}
    onChange={(e) => {
      const val = e.target.value;
      onChange(val === "" ? "" : Number(val));
    }}
  />
);

const NumberRangeField: React.FC<NumberRangeFieldProps> = ({
  label,
  min,
  max,
  value,
  onChange,
}) => {
  const [localMin, setLocalMin] = useState<number | "">(value.min);
  const [localMax, setLocalMax] = useState<number | "">(value.max);

  useEffect(() => {
    setLocalMin(value.min);
    setLocalMax(value.max);
  }, [value.min, value.max]);

  const handleMinChange = (newMin: number | "") => {
    setLocalMin(newMin);

    if (newMin === "") return;
    const validatedMin = Math.min(
      Math.max(min, newMin),
      localMax === "" ? max : localMax
    );

    onChange({ min: validatedMin, max: localMax === "" ? max : localMax });
  };

  const handleMaxChange = (newMax: number | "") => {
    setLocalMax(newMax);

    if (newMax === "") return;

    const validatedMax = Math.max(
      Math.min(max, newMax),
      localMin === "" ? min : localMin
    );

    onChange({ min: localMin === "" ? min : localMin, max: validatedMax });
  };

  return (
    <div className="mb-6">
      <label className="block mb-2 font-medium">{label}</label>
      <div className="flex gap-2">
        <NumberInput
          value={localMin}
          onChange={handleMinChange}
          min={min}
          max={max}
        />
        <NumberInput
          value={localMax}
          onChange={handleMaxChange}
          min={min}
          max={max}
        />
      </div>
    </div>
  );
};

export default NumberRangeField;
