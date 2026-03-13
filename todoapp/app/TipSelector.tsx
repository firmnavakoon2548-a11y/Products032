"use client";

type Props = {
  tipPercent: number;
  setTipPercent: (value: number) => void;
};

export default function TipSelector({ tipPercent, setTipPercent }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-2xl font-bold">Tip</label>
      <button
        onClick={() => setTipPercent(5)}
        className={`p-6 text-xl rounded ${
          tipPercent === 5 ? "bg-blue-400" : "bg-gray-300"
        }`}
      >
        5%
      </button>
    </div>
  );
}