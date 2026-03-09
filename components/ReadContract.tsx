"use client";
import { useReadContract } from "wagmi";
import { contractAddress, contractABI } from "@/lib/contract";

export default function ReadContract() {
  const { data, isLoading } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getCount",
  });

  if (isLoading) return <p>Loading...</p>;

  return <p>{data?.toString()}</p>;
}
