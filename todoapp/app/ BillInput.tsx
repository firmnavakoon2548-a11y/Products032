"use client";
import { ChangeEvent } from "react";

type Props = {
  bill: number;
  setBill: (value: number) => void;
};

export default function BillInput({ bill, setBill }: Props) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBill(Number(e.target.value));
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-2xl font-bold">Bill</label>
      <input
        type="number"
        value={bill}
        onChange={handleChange}
        className="bg-yellow-400 p-4 text-2xl text-center rounded"
      />
    </div>
  );
}