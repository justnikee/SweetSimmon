"use client";

import React from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { openFilter } from "@/store/slice/filterSlice";

const FilterButton = () => {
  const dispatch = useDispatch();
  return (
    <button
      type="button"
      onClick={() => dispatch(openFilter())}
      className="flex gap-2 items-center cursor-pointer"
    >
      <span className="uppercase text-sm">Sort</span>
      <Image src="/images/filter.png" height={12} width={12} alt="" />
    </button>
  );
};

export default FilterButton;
