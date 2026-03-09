"use client";

import { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useWriteContract } from "wagmi";
import ReadContract from "@/components/ReadContract";
import { contractABI, contractAddress } from "@/lib/contract";
export default function Home() {
  const [count, setCount] = useState(0);
  const [fetchedCount, setFetchedCount] = useState<number | null>(null);

  const writeContract = useWriteContract();

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-black-100 p-6">
      <ConnectButton />
      <main className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md">
        <h1 className="text-center text-2xl font-semibold text-zinc-900">
          Counter
        </h1>
        <p className="mt-6 text-center text-5xl font-bold text-zinc-900">
          <ReadContract />
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex-1 rounded-md bg-zinc-900 px-4 py-3 font-medium text-white transition hover:bg-zinc-700"
            onClick={() =>
              writeContract.mutate({
                address: contractAddress,
                abi: contractABI,
                functionName: "increment",
                args: [],
              })
            }
          >
            Increase
          </button>
          <button
            type="button"
            className="flex-1 rounded-md bg-zinc-200 px-4 py-3 font-medium text-zinc-900 transition hover:bg-zinc-300"
            onClick={() => writeContract.mutate({
                address: contractAddress,
                abi: contractABI,
                functionName: "decrement",
                args: [],
              })}
          >
            Decrease
          </button>
          <button
            type="button"
            className="flex-1 rounded-md bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-500"
            onClick={() => setFetchedCount(count)}
          >
            Get Count
          </button>
          <button
            type="button"
            className="flex-1 rounded-md bg-red-600 px-4 py-3 font-medium text-white transition hover:bg-red-500"
            onClick={() => writeContract.mutate({
                address: contractAddress,
                abi: contractABI,
                functionName: "reset",
                args: [],
              })}
          >
            Reset
          </button>
        </div>
        {fetchedCount !== null ? (
          <p className="mt-4 text-center text-sm text-zinc-700">
            Last fetched count: {fetchedCount}
          </p>
        ) : null}
      </main>
    </div>
  );
}
