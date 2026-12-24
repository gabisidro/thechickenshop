import { Button } from "@/components/ui/button"; // shadcn Button

interface QuantityPickerProps { // What the parent must pass in
  quantity: number; // The number to show
  onChange: (quantity: number) => void; // What to do when it changes
  min: number; // Lowest number allowed
  max: number; // Highest number allowed (the stock)
}

function QuantityPicker({ quantity, onChange, min, max }: QuantityPickerProps) { // The component
  return (
    <div className="flex items-center gap-2"> {/* Minus, number, plus in a row */}
      <Button variant="outline" size="icon" aria-label="One less" disabled={quantity <= min} onClick={() => onChange(quantity - 1)}>−</Button> {/* Minus, off at the lowest number */}
      <span className="w-8 text-center font-semibold">{quantity}</span> {/* Fixed width, so it doesn't jump */}
      <Button variant="outline" size="icon" aria-label="One more" disabled={quantity >= max} onClick={() => onChange(quantity + 1)}>+</Button> {/* Plus, off at the stock limit */}
    </div>
  );
}

export default QuantityPicker; // Lets other files import it