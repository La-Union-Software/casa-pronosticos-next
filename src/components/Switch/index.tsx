"use client";
import { useState } from "react";
import { Switch } from "@headlessui/react";

interface Props {
  state: boolean;
  onChange: () => void;
}

export default function SwitchCustom({ state, onChange }: Props) {
  return (
    <Switch
      checked={state}
      onChange={onChange}
      className={`${
        state ? "bg-primary-500" : "bg-gray-400"
      } relative inline-flex h-6 w-11 items-center rounded-full`}
    >
      <span className="sr-only">Enable notifications</span>
      <span
        className={`${
          state ? "translate-x-6" : "translate-x-1"
        } inline-block h-4 w-4 transform rounded-full bg-white transition`}
      />
    </Switch>
  );
}
