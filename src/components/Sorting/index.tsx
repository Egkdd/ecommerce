import Button from "../Button";
import SelectField from "../Filters/components/SelectField";

type SortingProps = {
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (value: string) => void;
  onResetSorting: () => void;
};

const Sorting: React.FC<SortingProps> = ({
  options,
  selectedValue,
  onChange,
  onResetSorting,
}) => {
  return (
    <aside className="w-64 bg-[#F6F5F2] rounded p-4 overflow-auto">
      <h2 className="text-xl font-semibold mb-4">Sort By</h2>

      <SelectField
        label="Sort"
        value={selectedValue}
        onChange={onChange}
        options={options}
      />

      <div className="mt-6">
        <Button variant="primary" size="md" fullWidth onClick={onResetSorting}>
          Reset
        </Button>
      </div>
    </aside>
  );
};

export default Sorting;
