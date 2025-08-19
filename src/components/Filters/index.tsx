import NumberRangeField from "./components/NumberRangeField";
import RadioGroupField from "./components/RadioGroupField";
import SelectField from "./components/SelectField";
import Button from "../Button";

type FiltersProps = {
  categories: string[];
  selectedCategory: string | "";
  onCategoryChange: (value: string) => void;
  priceRange: { min: number; max: number };
  onPriceRangeChange: (range: { min: number; max: number }) => void;
  showOnSale: boolean | null;
  onShowOnSaleChange: (value: boolean | null) => void;
  onResetFilters: () => void;
};

const Filters: React.FC<FiltersProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  showOnSale,
  onShowOnSaleChange,
  onResetFilters,
}) => {
  return (
    <aside className="w-full md:w-64 bg-[#F6F5F2] rounded p-4 overflow-auto">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>

      <SelectField
        label="Category"
        value={selectedCategory}
        onChange={onCategoryChange}
        options={[
          { value: "", label: "All" },
          ...categories.map((cat) => ({ value: cat, label: cat })),
        ]}
      />

      <NumberRangeField
        label="Price Range ($)"
        min={0}
        max={10000}
        value={priceRange}
        onChange={onPriceRangeChange}
      />

      <RadioGroupField<boolean | null>
        label="On Sale"
        name="sale"
        selectedValue={showOnSale}
        onChange={onShowOnSaleChange}
        options={[
          { value: null, label: "All" },
          { value: true, label: "On Sale" },
          { value: false, label: "Not On Sale" },
        ]}
      />
      <div className="mt-6">
        <Button variant="primary" size="md" fullWidth onClick={onResetFilters}>
          Reset
        </Button>
      </div>
    </aside>
  );
};

export default Filters;
